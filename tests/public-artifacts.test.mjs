import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function collectFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

function normalizeText(text) {
  return text
    .replace(/&rsquo;|&#39;|’/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

const RULE_SURFACES = [
  'FRAMEWORK.md',
  'docs/CHARTER.md',
  'docs/DECISION_PROTOCOL.md',
  'docs/GOVERNANCE.md',
  'docs/IMPLEMENTATION_GUIDE.md',
  'docs/THREAT_MODEL.md',
  'docs/FAQ.md',
  'docs/GLOSSARY.md',
  'docs/AUDITS/no-unilateral-exception-authority.md',
  'templates/CONTROL_MATRIX.md',
  'templates/DECISION_RECORD.md',
  'examples/README.md',
  'examples/community-resource-referral/decision-record.example.json',
  'framework.html',
  'governance.html',
  'casebook.html'
];

const REQUIRED_PHRASES = [
  'unilateral',
  'compassion',
  'evidence preservation',
  'emergency escalation',
  'sovereignty',
  'law',
  'policy',
  'safeguards'
];

test('no-unilateral-exception-authority rule is explicit across all scoped public artifacts', () => {
  for (const relPath of RULE_SURFACES) {
    const normalized = normalizeText(readText(relPath));
    for (const phrase of REQUIRED_PHRASES) {
      assert.ok(
        normalized.includes(phrase),
        `${relPath} is missing required rule phrase "${phrase}"`
      );
    }
  }

  const implHtml = normalizeText(readText('implementation.html'));
  assert.ok(
    implHtml.includes('unilateral exception authority'),
    'implementation.html must reference unilateral exception authority'
  );
});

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

  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) {
      errors.push(`${pointer}: ${value} < minimum ${schema.minimum}`);
    }
    if (schema.maximum !== undefined && value > schema.maximum) {
      errors.push(`${pointer}: ${value} > maximum ${schema.maximum}`);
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

test('decision-record.schema.json validates the example record and rejects unilateral exceptions', () => {
  const schema = JSON.parse(readText('schemas/decision-record.schema.json'));
  const example = JSON.parse(readText('examples/community-resource-referral/decision-record.example.json'));

  assert.equal(schema.properties.authorization.properties.unilateral_exception_prohibited.const, true);
  assert.equal(example.authorization.unilateral_exception_prohibited, true);
  assert.deepEqual(validateAgainstSchema(schema, example), []);

  // Backward compatibility: omitting the optional field still passes v1.0 validation.
  const withoutOptional = structuredClone(example);
  delete withoutOptional.authorization.unilateral_exception_prohibited;
  assert.deepEqual(validateAgainstSchema(schema, withoutOptional), []);

  // Negative check: setting unilateral_exception_prohibited to false must fail schema validation.
  const invalidFalse = structuredClone(example);
  invalidFalse.authorization.unilateral_exception_prohibited = false;
  const errors = validateAgainstSchema(schema, invalidFalse);
  assert.ok(errors.some((e) => e.includes('unilateral_exception_prohibited')));
});

test('all local links in Markdown and HTML artifacts resolve to existing files', () => {
  const files = collectFiles(ROOT, ['.md', '.html']);
  const mdLinkRe = /\[[^\]]*\]\(([^)]+)\)/g;
  const htmlAttrRe = /\b(?:href|src)="([^"]+)"/g;
  const missing = [];

  for (const fullPath of files) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const relFile = path.relative(ROOT, fullPath);
    const patterns = fullPath.endsWith('.md') ? [mdLinkRe] : [htmlAttrRe];

    for (const re of patterns) {
      re.lastIndex = 0;
      let match;
      while ((match = re.exec(content)) !== null) {
        const rawTarget = match[1].trim();
        if (
          !rawTarget ||
          rawTarget.startsWith('#') ||
          rawTarget.startsWith('http://') ||
          rawTarget.startsWith('https://') ||
          rawTarget.startsWith('mailto:')
        ) {
          continue;
        }
        const cleanTarget = rawTarget.split('#')[0].split('?')[0];
        if (!cleanTarget) continue;
        const resolved = path.resolve(path.dirname(fullPath), cleanTarget);
        if (!fs.existsSync(resolved)) {
          missing.push(`${relFile} -> ${rawTarget}`);
        }
      }
    }
  }

  assert.deepEqual(missing, []);
});

test('per-artifact Civic AI Canon proposal preserves permission, sovereignty, and bidirectional provenance', () => {
  const proposalPath = 'docs/PROPOSALS/civic-ai-canon-decision-record.md';
  const proposal = normalizeText(readText(proposalPath));

  for (const required of [
    'lff-canon-2026-001',
    'schemas/decision-record.schema.json',
    'templates/decision_record.md',
    'examples/community-resource-referral/decision-record.example.json',
    'mit license',
    'sovereign',
    'bidirectional provenance',
    'deliberate decision',
    'not yet submitted or accepted',
    'zero private'
  ]) {
    assert.ok(
      proposal.includes(required),
      `${proposalPath} is missing required invariant text "${required}"`
    );
  }

  for (const crossLinkFile of ['PROVENANCE.md', 'docs/GOVERNANCE.md', 'governance.html', 'CHANGELOG.md']) {
    const text = readText(crossLinkFile);
    assert.ok(
      text.includes('civic-ai-canon-decision-record.md'),
      `${crossLinkFile} must cross-link ${proposalPath}`
    );
  }

  // Ensure the proposal does not reproduce the PROVENANCE.md-only Lumina quotations or private thread claims.
  assert.ok(!proposal.includes('compass keeps us oriented'));
  assert.ok(!proposal.includes('ritualized joy is a control surface'));
});
