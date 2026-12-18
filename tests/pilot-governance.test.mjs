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

test('pilot governance controls proposal covers all nine control dimensions, independent approval gate, and cross-links', () => {
  const proposalPath = 'docs/PROPOSALS/pilot-governance-controls-thresholds.md';
  const proposal = normalizeText(readText(proposalPath));

  for (const required of [
    'lff-prop-2026-003',
    'proposal only',
    'retention windows',
    'audit hashes',
    'routing categories',
    'privacy-impact triggers',
    'custody steps',
    'append-only logging',
    'dual review',
    'decompression options',
    'measurable success thresholds',
    'independent_approval_gate',
    'schemas/pilot-governance-gate.schema.json'
  ]) {
    assert.ok(
      proposal.includes(required),
      `${proposalPath} is missing required element "${required}"`
    );
  }

  for (const refFile of ['docs/PILOT_PLAN.md', 'docs/GLOSSARY.md', 'templates/README.md']) {
    const content = readText(refFile);
    assert.ok(
      content.includes('pilot-governance-controls-thresholds.md'),
      `${refFile} must cross-link ${proposalPath}`
    );
  }
});

test('draft pilot-governance-gate.schema.json validates the fictional example and enforces governance & privacy invariants', () => {
  const schema = JSON.parse(readText('schemas/pilot-governance-gate.schema.json'));
  const example = JSON.parse(readText('examples/community-resource-referral/pilot-governance-gate.example.json'));
  const decisionExample = JSON.parse(readText('examples/community-resource-referral/decision-record.example.json'));

  assert.equal(example.related_decision_id, decisionExample.decision_id);
  assert.deepEqual(validateAgainstSchema(schema, example), []);

  // Negative check: private_records_excluded must remain true.
  const unredacted = structuredClone(example);
  unredacted.privacy_boundary.private_records_excluded = false;
  assert.ok(
    validateAgainstSchema(schema, unredacted).some((e) => e.includes('private_records_excluded')),
    'schema must reject private_records_excluded=false'
  );

  // Negative check: redaction_checked must remain true.
  const uncheckedRedaction = structuredClone(example);
  uncheckedRedaction.privacy_boundary.redaction_checked = false;
  assert.ok(
    validateAgainstSchema(schema, uncheckedRedaction).some((e) => e.includes('redaction_checked')),
    'schema must reject redaction_checked=false'
  );

  // Negative check: unilateral_exception_prohibited must remain true.
  const unilateral = structuredClone(example);
  unilateral.unilateral_exception_prohibited = false;
  assert.ok(
    validateAgainstSchema(schema, unilateral).some((e) => e.includes('unilateral_exception_prohibited')),
    'schema must reject unilateral_exception_prohibited=false'
  );

  // Negative check: self-approval / single-reviewer collapse must fail.
  const singleReviewer = structuredClone(example);
  singleReviewer.dual_review.distinct_reviewers_required = 1;
  assert.ok(
    validateAgainstSchema(schema, singleReviewer).some((e) => e.includes('distinct_reviewers_required')),
    'schema must reject distinct_reviewers_required=1'
  );

  // Negative check: audit hashes must exclude raw PII in public hashes.
  const piiHash = structuredClone(example);
  piiHash.audit_hashing.excludes_raw_pii_in_public_hashes = false;
  assert.ok(
    validateAgainstSchema(schema, piiHash).some((e) => e.includes('excludes_raw_pii_in_public_hashes')),
    'schema must reject excludes_raw_pii_in_public_hashes=false'
  );

  // Negative check: missing any core governance or threshold block must fail.
  for (const requiredSection of [
    'retention_windows',
    'audit_hashing',
    'routing_categories',
    'privacy_impact_triggers',
    'custody_steps',
    'append_only_logging',
    'dual_review',
    'decompression_options',
    'success_thresholds',
    'independent_approval_gate'
  ]) {
    const missing = structuredClone(example);
    delete missing[requiredSection];
    assert.ok(
      validateAgainstSchema(schema, missing).some((e) => e.includes(requiredSection)),
      `schema must require "${requiredSection}"`
    );
  }
});
