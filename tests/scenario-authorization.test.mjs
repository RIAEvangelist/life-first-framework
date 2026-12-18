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
    const matches = allowed.includes(actual) || (actual === 'integer' && allowed.includes('number'));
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

test('scenario authorization proposal covers all eleven lifecycle dimensions, pre-execution authority gate, and cross-links', () => {
  const proposalPath = 'docs/PROPOSALS/scenario-authorization-and-abuse-test.md';
  const proposal = normalizeText(readText(proposalPath));

  for (const required of [
    'lff-prop-2026-004',
    'proposal for discussion only',
    'pre_execution_authority_gate',
    '1. observation',
    '2. evidence',
    '3. confidence',
    '4. escalation',
    '5. dual review',
    '6. bounded action',
    '7. audit',
    '8. retention and expiry',
    '9. reversal',
    '10. appeal',
    '11. abuse test',
    'schemas/scenario-authorization.schema.json',
    'examples/community-resource-referral/scenario-authorization.example.json'
  ]) {
    assert.ok(proposal.includes(required), `Proposal missing "${required}"`);
  }

  assert.ok(normalizeText(readText('docs/GLOSSARY.md')).includes('lff-prop-2026-004'));
  assert.ok(normalizeText(readText('docs/PILOT_PLAN.md')).includes('lff-prop-2026-004'));
  assert.ok(normalizeText(readText('docs/THREAT_MODEL.md')).includes('lff-prop-2026-004'));
  assert.ok(normalizeText(readText('examples/community-resource-referral/README.md')).includes('scenario-authorization.example.json'));
});

test('draft scenario-authorization.schema.json validates the fictional CRR-PILOT-0042 example and enforces authority and abuse-test invariants', () => {
  const schema = JSON.parse(readText('schemas/scenario-authorization.schema.json'));
  const example = JSON.parse(readText('examples/community-resource-referral/scenario-authorization.example.json'));

  const errors = validateAgainstSchema(schema, example);
  assert.deepEqual(errors, [], `Schema validation errors: ${errors.join('; ')}`);
  assert.equal(example.authorization_status, 'proposed_for_discussion_only');
  assert.equal(example.pre_execution_authority_gate.execution_authorized, false);
  assert.equal(example.pre_execution_authority_gate.unilateral_exception_prohibited, true);
  assert.equal(example.abuse_test.synthetic_only_abuse_test, true);
  assert.equal(example.abuse_test.isolated_sandbox_only, true);
  assert.equal(example.abuse_test.stop_on_fail, true);

  // Reject unilateral exception bypass or live abuse testing
  const unsafe = structuredClone(example);
  unsafe.pre_execution_authority_gate.unilateral_exception_prohibited = false;
  unsafe.abuse_test.synthetic_only_abuse_test = false;
  const unsafeErrors = validateAgainstSchema(schema, unsafe);
  assert.ok(unsafeErrors.length >= 2, 'Schema must reject unilateral bypass or non-synthetic abuse testing');
});
