# Public Artifact Audit: No Unilateral Exception Authority

- **Audit date:** 2026-12-18
- **Scope:** Public framework, charter, decision protocol, governance, implementation guide, threat model, glossary, FAQ, JSON schema, toolkit templates, fictional casebook, and public website pages.
- **Rule verified:** Compassion or protective intent MAY trigger bounded evidence preservation and emergency escalation to an authorized human or service, but MUST NOT authorize unilateral bypass of law, policy, safeguards, or another person's sovereignty.

## Baseline Audit Findings (Pre-Remediation)

Scanning the `main` baseline (`76017c8`) established the following gaps:

1. **Missing explicit rule across normative text (`FRAMEWORK.md`, `docs/CHARTER.md`, `docs/DECISION_PROTOCOL.md`, `docs/GOVERNANCE.md`, `docs/IMPLEMENTATION_GUIDE.md`, `docs/THREAT_MODEL.md`, `docs/FAQ.md`, `docs/GLOSSARY.md`):**
   - `docs/FAQ.md` previously stated *"Protective intent does not create authority"* and `docs/DECISION_PROTOCOL.md` stated *"Urgency does not erase accountability"*, while `docs/GOVERNANCE.md` prohibited waiving prohibited practices.
   - However, **zero** occurrences of `unilateral` or `compassion` existed across the repository, and no normative document explicitly connected protective intent / compassion to bounded evidence preservation and emergency escalation while prohibiting unilateral bypass of law, policy, safeguards, or another person's sovereignty.
2. **Templates and machine-readable schema (`templates/CONTROL_MATRIX.md`, `templates/DECISION_RECORD.md`, `schemas/decision-record.schema.json`, `examples/community-resource-referral/decision-record.example.json`):**
   - Exception checklists and the Decision Record schema did not include an explicit check or machine-readable field prohibiting unilateral exception authority.
3. **Casebook and public website (`examples/README.md`, `framework.html`, `governance.html`, `implementation.html`, `casebook.html`):**
   - The non-negotiable safeguards grid on `framework.html` and boundary statements on `governance.html`, `implementation.html`, `casebook.html`, and `examples/README.md` did not state the rule explicitly.

## Remediation Applied

- Added the explicit non-negotiable boundary in `FRAMEWORK.md` (§ 8), prohibited practice in `docs/CHARTER.md`, emergency-condition constraint in `docs/DECISION_PROTOCOL.md`, decision-rights and exception constraints in `docs/GOVERNANCE.md`, `LF-15 Exceptions` clarification in `docs/IMPLEMENTATION_GUIDE.md`, misuse/failure row in `docs/THREAT_MODEL.md`, FAQ guidance in `docs/FAQ.md`, and glossary definition in `docs/GLOSSARY.md`.
- Updated `templates/CONTROL_MATRIX.md` and `templates/DECISION_RECORD.md` with explicit verification checkboxes.
- Added optional `authorization.unilateral_exception_prohibited` (`const: true`) to `schemas/decision-record.schema.json` (preserving backward compatibility with `record_version: "1.0"`) and populated it alongside an explicit safeguard entry in `examples/community-resource-referral/decision-record.example.json`.
- Updated `examples/README.md`, `framework.html`, `governance.html`, `implementation.html`, and `casebook.html` so public documentation, casebook boundaries, and website pages stay aligned.
- Added automated verification in `tests/public-artifacts.test.mjs` covering normative rule presence, Decision Record schema positive/negative validation, and local Markdown/HTML link integrity.
