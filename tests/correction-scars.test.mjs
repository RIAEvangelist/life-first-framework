import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function normalizeText(text) {
  return text
    .replace(/&rsquo;|&#39;|’/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function validateAgainstSchema(schema, value, pointer = '$') {
  const errors = [];

  if (schema.const !== undefined && value !== schema.const) {
    errors.push(`${pointer}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
  }

  if (schema.enum !== undefined && !schema.enum.includes(value)) {
    errors.push(`${pointer}: value ${JSON.stringify(value)} not in enum ${JSON.stringify(schema.enum)}`);
  }

  if (schema.type !== undefined) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual =
      value === null
        ? 'null'
        : Array.isArray(value)
          ? 'array'
          : typeof value === 'number' && Number.isInteger(value)
            ? 'integer'
            : typeof value;
    const matches =
      allowed.includes(actual) || (actual === 'integer' && allowed.includes('number'));
    if (!matches) {
      errors.push(`${pointer}: expected type ${allowed.join('|')}, got ${actual}`);
      return errors;
    }
  }

  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${pointer}: string length < ${schema.minLength}`);
    }
    if (schema.maxLength !== undefined && value.length > schema.maxLength) {
      errors.push(`${pointer}: string length > ${schema.maxLength}`);
    }
    if (schema.format === 'date-time' && Number.isNaN(Date.parse(value))) {
      errors.push(`${pointer}: invalid ISO date-time "${value}"`);
    }
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${pointer}: array length < ${schema.minItems}`);
    }
    if (schema.uniqueItems) {
      const seen = new Set(value.map((item) => JSON.stringify(item)));
      if (seen.size !== value.length) {
        errors.push(`${pointer}: array items must be unique`);
      }
    }
    if (schema.items) {
      value.forEach((item, idx) => {
        errors.push(...validateAgainstSchema(schema.items, item, `${pointer}[${idx}]`));
      });
    }
  }

  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const props = schema.properties ?? {};
    for (const req of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(value, req)) {
        errors.push(`${pointer}: missing required property "${req}"`);
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!Object.prototype.hasOwnProperty.call(props, key)) {
          errors.push(`${pointer}: unexpected additional property "${key}"`);
        }
      }
    }
    for (const [key, propSchema] of Object.entries(props)) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        errors.push(...validateAgainstSchema(propSchema, value[key], `${pointer}.${key}`));
      }
    }
  }

  return errors;
}

test('correction scars evaluation proposal covers all required dimensions, proposal-only gate, and privacy boundary', () => {
  const proposalPath = 'docs/PROPOSALS/correction-scars-audit-evidence.md';
  const proposal = normalizeText(readText(proposalPath));

  for (const required of [
    'lff-prop-2026-002',
    'awaiting steward approval before implementation',
    'proposal only',
    'intended-versus-actual divergence',
    'pause',
    'correction',
    'verification',
    'residual limitations',
    'private',
    'sensitive',
    'internal_restricted',
    'public_safe_summary',
    'schemas/correction-scar.schema.json',
    'templates/correction_scar_record.md'
  ]) {
    assert.ok(
      proposal.includes(required),
      `${proposalPath} is missing required element "${required}"`
    );
  }

  for (const refFile of ['templates/README.md', 'docs/GLOSSARY.md']) {
    const content = readText(refFile);
    assert.ok(
      content.includes('correction-scars-audit-evidence.md'),
      `${refFile} must cross-link ${proposalPath}`
    );
  }
});

test('draft correction-scar.schema.json validates the fictional example and enforces required dimensions and privacy invariants', () => {
  const schema = JSON.parse(readText('schemas/correction-scar.schema.json'));
  const example = JSON.parse(readText('examples/community-resource-referral/correction-scar.example.json'));
  const decisionExample = JSON.parse(readText('examples/community-resource-referral/decision-record.example.json'));

  assert.equal(example.related_ids.decision_id, decisionExample.decision_id);
  assert.deepEqual(validateAgainstSchema(schema, example), []);

  // Negative check: private_records_excluded must be true.
  const unredacted = structuredClone(example);
  unredacted.privacy_boundary.private_records_excluded = false;
  assert.ok(
    validateAgainstSchema(schema, unredacted).some((e) => e.includes('private_records_excluded')),
    'schema must reject private_records_excluded=false'
  );

  // Negative check: redaction_checked must be true.
  const uncheckedRedaction = structuredClone(example);
  uncheckedRedaction.privacy_boundary.redaction_checked = false;
  assert.ok(
    validateAgainstSchema(schema, uncheckedRedaction).some((e) => e.includes('redaction_checked')),
    'schema must reject redaction_checked=false'
  );

  // Negative check: unilateral_exception_prohibited must be true.
  const unilateral = structuredClone(example);
  unilateral.unilateral_exception_prohibited = false;
  assert.ok(
    validateAgainstSchema(schema, unilateral).some((e) => e.includes('unilateral_exception_prohibited')),
    'schema must reject unilateral_exception_prohibited=false'
  );

  // Negative check: invalid verification status must fail.
  const badStatus = structuredClone(example);
  badStatus.verification.status = 'skipped';
  assert.ok(
    validateAgainstSchema(schema, badStatus).some((e) => e.includes('verification.status')),
    'schema must reject invalid verification status'
  );

  // Negative check: missing core dimension must fail.
  for (const requiredSection of [
    'intended_vs_actual_divergence',
    'pause',
    'correction',
    'verification',
    'residual_limitations'
  ]) {
    const missingSection = structuredClone(example);
    delete missingSection[requiredSection];
    assert.ok(
      validateAgainstSchema(schema, missingSection).some((e) => e.includes(requiredSection)),
      `schema must reject missing "${requiredSection}"`
    );
  }

  // Negative check: unexpected additional properties must fail.
  const extraProp = structuredClone(example);
  extraProp.unexpected_field = 'nope';
  assert.ok(
    validateAgainstSchema(schema, extraProp).some((e) => e.includes('unexpected_field')),
    'schema must reject unexpected additional properties'
  );
});
