# Per-Artifact Contribution Proposal: Life First Decision Record Schema for Civic AI Canon

- **Proposal ID:** LFF-CANON-2026-001
- **Status:** Proposed — awaiting deliberate steward decision (not yet submitted or accepted)
- **Authorization boundary:** In-principle hybrid collaboration only ([PROVENANCE.md](../../PROVENANCE.md)). Any external submission, pull request, or Canonize filing requires a deliberate decision by the Life First Founding Steward and independent review by Civic AI Canon stewards.
- **Target external reference:** [Civic AI Canon origin](https://github.com/chrisblask1/civic-ai-canon) / [QuietWire-maintained Civic AI Canon mirror](https://github.com/QuietWire-Civic-AI/civic-ai-canon) (public mirror reviewed at commit `6f7402d5822bb0480e6ec00192e593a418bbd690`).

## 1. Purpose and Scope

Under Life First's [hybrid collaboration model](../../PROVENANCE.md#hybrid-collaboration-model), Life First remains an independent project with its own repository, stewardship, and site, while selected public artifacts may be deliberately proposed for contribution to Civic AI Canon with explicit attribution and provenance links in both directions.

This proposal evaluates Life First's public v0.3 artifacts and selects **one specific, self-contained public artifact package** to propose when deliberate submission is approved.

## 2. Candidate Artifact Evaluation

Each public v0.3 artifact was evaluated against five criteria: (a) unambiguous original authorship and MIT permission, (b) zero private thread material or personal data, (c) genuine value and non-duplication against Civic AI Canon's existing public tree (`6f7402d5822bb0480e6ec00192e593a418bbd690`), (d) clean sovereignty without coupling governance or roadmaps, and (e) clear bidirectional provenance.

| Candidate Life First artifact | Public permission & zero private text | Canon gap & fit | Sovereignty & boundary cleanliness | Evaluation outcome |
| --- | --- | --- | --- | --- |
| [`schemas/decision-record.schema.json`](../../schemas/decision-record.schema.json) (+ companion [`templates/DECISION_RECORD.md`](../../templates/DECISION_RECORD.md) and fictional [`examples/community-resource-referral/decision-record.example.json`](../../examples/community-resource-referral/decision-record.example.json)) | Original v0.3 work under [MIT License](../../LICENSE); zero third-party or thread text | High fit: Canon `6f7402d5` has prose templates (`02_Technical_Architecture/`, `03_Governance_Models/`) and no `schemas/` directory or Draft 2020-12 consequential decision schema | Clean-room standalone schema (`$id` anchored to Life First); usable by any Canon node without transferring Life First stewardship | **Selected** |
| [`FRAMEWORK.md`](../../FRAMEWORK.md) | Original v0.3 normative text under MIT | Overlaps broader governance prose (`CADANS_Governance_and_Safeguards.md`) and carries Life First-specific adoption tiers | Better retained canonically in Life First and linked rather than forked | Retain & link |
| [`docs/DECISION_PROTOCOL.md`](../../docs/DECISION_PROTOCOL.md) | Original v0.3 process doc under MIT | Operational workflow tightly coupled to Life First Gates 0–6 and internal templates | Better linked as companion context to the schema | Companion link only |
| [`templates/PROVENANCE_RECORD.md`](../../templates/PROVENANCE_RECORD.md) | Original template under MIT | Canon already defines attestation/frontmatter workflow in its own `CONTRIBUTING.md` | Avoids duplicating Canon's existing provenance intake process | Not selected |

## 3. Selected Artifact Package

- **Primary contributed artifact:** [`schemas/decision-record.schema.json`](../../schemas/decision-record.schema.json) (JSON Schema Draft 2020-12, `record_version: "1.0"`).
- **Accompanying non-normative discussion & validation references:**
  - [`templates/DECISION_RECORD.md`](../../templates/DECISION_RECORD.md) (human-readable review checklist aligned with the schema fields), and
  - [`examples/community-resource-referral/decision-record.example.json`](../../examples/community-resource-referral/decision-record.example.json) (fully fictional worked example passing schema validation).
- **Why it complements Civic AI Canon (`6f7402d5`):**
  1. Gives CADANS interoperability and validator workflows ([Interoperability Layer for External AI Systems](https://github.com/QuietWire-Civic-AI/civic-ai-canon/blob/6f7402d5822bb0480e6ec00192e593a418bbd690/02_Technical_Architecture/Interoperability_Layer_for_External_AI_Systems.md)) a concrete, strict (`additionalProperties: false`) machine-readable schema for a scoped consequential AI-assisted decision.
  2. Enforces epistemic separation between `observed`, `inference`, `generated`, and `unknown` evidence classifications alongside explicit `uncertainty` and `confidence` levels.
  3. Requires at least two evaluated `options` (encouraging no-action/non-AI alternatives), `data_minimization`, accountable `review`, accessible affected-person `agency` (`notice`, `human_alternative`, `correction`, `appeal`), `monitoring` warning/stop thresholds, and `authorization.unilateral_exception_prohibited` (`const: true`).
- **Explicit exclusions:** This proposal covers **only** the public MIT-licensed files named above. It excludes private collaboration thread correspondence, private attachments, deployment accountabilities, third-party references, and any Life First stewardship, branding, or conformance authority.

## 4. Public Permission, Licensing, and Zero-Private-Material Audit

- **Authorship & copyright:** Independently drafted for Life First (`Copyright (c) 2026 Roshi __`), verified in [PROVENANCE.md](../../PROVENANCE.md#license-scope).
- **License:** [MIT License](../../LICENSE) — permits copying, modification, and distribution with copyright and permission notice preserved.
- **Canon frontmatter alignment:** Per QuietWire's [Canon `CONTRIBUTING.md`](https://github.com/QuietWire-Civic-AI/civic-ai-canon/blob/6f7402d5822bb0480e6ec00192e593a418bbd690/CONTRIBUTING.md), any eventual Canon proposal submission MUST include Canon frontmatter (`license: MIT`, `policy_version`, `policy_sha256`) computed from the exact approved submission commit at filing time.
- **Private material check:** None of the three files contain personal data, credentials, private correspondence, private attachments, or third-party quotations (the two expressly cleared Lumina quotations appear only in [PROVENANCE.md](../../PROVENANCE.md) and [governance.html](../../governance.html)).

## 5. Sovereignty and Non-Affiliation Boundary

1. **Dual sovereignty:** Life First (`RIAEvangelist/life-first-framework`) and Civic AI Canon (`chrisblask1/civic-ai-canon` / `QuietWire-Civic-AI/civic-ai-canon`) remain completely independent repositories with separate maintainers, review gates, release cadences, and licenses.
2. **Fork/adaptation clarity:** If Civic AI Canon accepts a copy or adaptation, Canon owns its copy inside its tree under MIT attribution, while Life First retains authoritative upstream ownership of `https://riaevangelist.github.io/life-first-framework/schemas/decision-record.schema.json`.
3. **Honest status boundary:** Neither this proposal nor Life First claims Canon acceptance, merge, reciprocal link, endorsement, sponsorship, certification, or joint governance unless and until a public Canon record establishes it.

## 6. Bidirectional Provenance Specification

When deliberate submission is authorized, provenance MUST be recorded in both directions:

### 6.1 Outbound provenance metadata (for eventual Canon submission)

```yaml
# Staged metadata to pair with Canon CONTRIBUTING.md frontmatter upon deliberate submission
upstream_project: Life First Framework
upstream_steward: Roshi __
upstream_repository: https://github.com/RIAEvangelist/life-first-framework
upstream_artifacts:
  - schemas/decision-record.schema.json (record_version 1.0, MIT)
  - templates/DECISION_RECORD.md (companion checklist, MIT)
  - examples/community-resource-referral/decision-record.example.json (fictional example, MIT)
upstream_provenance_record: https://github.com/RIAEvangelist/life-first-framework/blob/main/PROVENANCE.md
license: MIT
attribution: "Originally drafted for Life First Framework (Roshi __) under the MIT License."
sovereignty_note: "Contributed per-artifact under MIT; Life First and Civic AI Canon remain independent projects."
```

### 6.2 Inbound provenance record (in Life First)

- Tracked in [PROVENANCE.md](../../PROVENANCE.md#per-artifact-canon-contribution-proposals) with explicit `Proposed — pending deliberate decision` status.
- Updated with the exact Canon PR / commit URL only after an actual public Canon submission and steward disposition exist.

## 7. Deliberate Decision Gate (Required Before Any External Submission)

No pull request, issue, or Canonize filing may be opened against Civic AI Canon until all four checks pass:

1. [ ] **Life First Founding Steward authorization:** Roshi explicitly approves proposing `LFF-CANON-2026-001` (`schemas/decision-record.schema.json` package) to Civic AI Canon.
2. [ ] **Exact commit pinning:** Record the exact Life First `main` commit SHA and SHA-256 digests of the three staged files in the submission packet.
3. [ ] **Canon submission format check:** Confirm preferred Canon route (Ledger Room / Canonize page or PR with `/templates` and `license` / `policy_version` / `policy_sha256` frontmatter per Canon `CONTRIBUTING.md`).
4. [ ] **Canon steward / archivist disposition:** Record Civic AI Canon's independent archivist triage and steward review outcome in [PROVENANCE.md](../../PROVENANCE.md) without implying affiliation beyond the recorded public artifact.
