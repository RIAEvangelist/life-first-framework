# Proposal and Bounded Design: Correction Scars as First-Class Audit Evidence

- **Proposal ID:** LFF-PROP-2026-002
- **Status:** Proposed — awaiting steward approval before implementation (proposal only)
- **Authorization boundary:** Evaluation and bounded design proposal only. No normative framework change, conformance requirement, or production deployment claim is authorized until reviewed and approved under [GOVERNANCE.md](../GOVERNANCE.md) and [CHANGE_PROPOSAL.md](../../templates/CHANGE_PROPOSAL.md).
- **Primary references:** [FRAMEWORK.md](../../FRAMEWORK.md), [DECISION_PROTOCOL.md](../DECISION_PROTOCOL.md), [METRICS.md](../METRICS.md), [THREAT_MODEL.md](../THREAT_MODEL.md), [APPEAL_AND_CORRECTION_RECORD.md](../../templates/APPEAL_AND_CORRECTION_RECORD.md), [INCIDENT_AND_REPAIR_RECORD.md](../../templates/INCIDENT_AND_REPAIR_RECORD.md), [decision-record.schema.json](../../schemas/decision-record.schema.json).

## 1. Evaluation Question and Problem Statement

Life First requires teams to distinguish observed facts from inferences, pause when safeguards fail, repair downstream harm, and learn visibly from errors ([FRAMEWORK.md](../../FRAMEWORK.md) §§ 3, 4.7, 7). Today, however, evidence about what went wrong and what was repaired is fragmented:

- `schemas/decision-record.schema.json` (`record_version: "1.0"`) carries only optional free-text strings (`outcome`, `learning`), which do not distinguish intended-versus-actual divergence, whether a pause occurred, what downstream repairs happened, how verification was performed, or what residual limitations remain.
- `templates/INCIDENT_AND_REPAIR_RECORD.md` and `templates/APPEAL_AND_CORRECTION_RECORD.md` capture repair prose for human review, but lack a structured, linkable audit artifact connecting a scoped decision (`decision_id`) to verified repair and ongoing residual-risk monitoring.
- Without an explicit boundary between internal operational records and public-safe summaries, teams risk either (a) silent output edits that leave downstream harm unrecorded ("invisible repair"), or (b) over-sharing sensitive case records when trying to publish learning summaries.

**Evaluation conclusion:** Yes — **correction scars SHOULD become a first-class, bounded audit artifact** in a future approved release (candidate v0.4), implemented as a **standalone, link-coupled artifact** (`correction-scar` record) rather than mutating pre-decision v1.0 Decision Records or exposing private operational evidence.

## 2. Alternatives Evaluated

| Option | Summary | Assessment | Outcome |
| --- | --- | --- | --- |
| **A. Status quo (prose only)** | Rely solely on `INCIDENT_AND_REPAIR_RECORD.md`, `APPEAL_AND_CORRECTION_RECORD.md`, and free-text `outcome` / `learning` fields. | Fails to guarantee structured capture of pause triggers, independent repair verification, or residual limitations; makes recurrence and repair-completeness auditing fragile. | Rejected |
| **B. Inline mutation of `decision-record.schema.json` v1.0** | Embed mandatory scar arrays directly inside the pre-decision `Decision Record` schema. | Breaks backward compatibility (`additionalProperties: false` on `record_version: "1.0"`) and mixes pre-action authorization with post-action incident/repair evidence that may carry tighter access controls. | Rejected |
| **C. Bounded standalone Correction Scar artifact** | Introduce a dedicated `Correction Scar` artifact linked by `decision_id` (and optional `incident_id` / `appeal_id`), strictly split into access-controlled internal evidence vs. minimized public-safe summaries. | Preserves v1.0 Decision Record compatibility, isolates sensitive operational detail behind access controls, and enforces explicit verification and residual-limitation tracking before closure. | **Selected** |

## 3. Bounded Design Specification

A **correction scar** records the full arc from unexpected divergence through verified repair and remaining limitations. Every first-class correction scar MUST structure five core dimensions plus explicit privacy and authority boundaries:

### 3.1 Five Core Audit Dimensions

1. **Intended-versus-actual divergence (`intended_vs_actual_divergence`):**
   - `intended_behavior`: what the authorized workflow, control, or model boundary was supposed to do.
   - `actual_behavior`: what was observed in practice (distinct from speculation or blame).
   - `divergence_category`: structured class (`drift`, `scope_expansion`, `evidence_failure`, `control_bypass`, `override_error`, `accessibility_failure`, `supplier_change`, or `other`).
   - `affected_people`: broad affected roles/groups (including non-users) without naming private individuals in public layers.
2. **Pause (`pause`):**
   - `paused`: boolean indicating whether the affected workflow or scope was paused.
   - `trigger`: specific mandatory pause condition ([FRAMEWORK.md](../../FRAMEWORK.md) § 7 / [DECISION_PROTOCOL.md](../DECISION_PROTOCOL.md)) or stop threshold reached (or explicit documented justification if bounded containment operated without a full halt).
   - `paused_at` and optional `resumed_at`: ISO 8601 timestamps bounding exposure duration.
   - `containment_notes`: steps taken to halt downstream propagation and preserve evidence without expanding collection or access.
3. **Correction (`correction`):**
   - `summary`: plain-language summary of what was changed and repaired.
   - `actions`: concrete corrective changes to records, prompts, tools, controls, or human workflows.
   - `downstream_repair_scope`: explicit accounting of reachable downstream copies, referrals, entitlements, or notices repaired (or why any downstream effect remains unreachable).
   - `authorized_by`: accountable role authorizing the corrective change.
4. **Verification (`verification`):**
   - `status`: `verified`, `partially_verified`, `failed`, or `pending` (a scar MUST NOT be treated as closed while `pending` or `failed`).
   - `method`: concrete test, re-run gate, tabletop check, or independent audit used to verify the correction.
   - `verifier_role`: role independent of the immediate error where required by risk tier.
   - `verified_at`: ISO 8601 timestamp (nullable while `pending`).
   - `evidence_refs`: non-sensitive internal references or test IDs proving verification ran.
5. **Residual limitations (`residual_limitations`):**
   - `limitations`: list of unresolved constraints, edge cases, uncertainty, or partial-repair boundaries that persist after verification.
   - `risk_bearers`: who continues to bear residual risk.
   - `monitoring_follow_up`: paired metric / counter-metric and stop threshold watching for recurrence ([METRICS.md](../METRICS.md)).
   - `next_review_at`: ISO 8601 review or expiry date.

### 3.2 Privacy, Confidentiality, and Non-Exposure Boundary

Correction scars often arise from real user appeals, safety incidents, or control failures. To satisfy [THREAT_MODEL.md](../THREAT_MODEL.md) (*Abuse-resistant transparency*) and Life First's public release boundary ([PROVENANCE.md](../../PROVENANCE.md)), the design enforces a **two-layer separation**:

- **Access classification (`access_classification`):**
  - `internal_restricted`: stored strictly in an organization's access-controlled evidence repository alongside `INCIDENT_AND_REPAIR_RECORD.md` and `APPEAL_AND_CORRECTION_RECORD.md`. Never committed to public repositories.
  - `public_safe_summary`: redacted, aggregate or fictionalized summary safe for [TRANSPARENCY_REPORT.md](../../templates/TRANSPARENCY_REPORT.md) or public casebooks.
- **Hard non-exposure fields (`privacy_boundary`):**
  - `private_records_excluded: true` (`const: true`) — affirms that personal data, protected records, active-case details, credentials, and exploit-enabling security thresholds are excluded from the artifact before sharing or publication.
  - `redaction_checked: true` (`const: true`) — affirms human review of the boundary before export or publication.
  - `retention`: explicit retention and deletion rule aligned with `data_minimization`.
- **No unilateral exception authority (`unilateral_exception_prohibited: true`):** Consistent with [FRAMEWORK.md](../../FRAMEWORK.md) § 8, a correction scar documents protective pauses and emergency escalations honestly, and MUST NOT be used to retroactively ratify or excuse a unilateral bypass of law, policy, safeguards, or another person's sovereignty.

## 4. Safeguard Impact, Misuse Analysis, and Counter-Metrics

| Foreseeable misuse / failure | Preventive / structural control in this design | Paired counter-metric ([METRICS.md](../METRICS.md)) |
| --- | --- | --- |
| **Scar theater** (recording scars while leaving broken workflows running) | Mandatory `pause` block and non-pending `verification.status` gate before closure | Percentage of Tier 2–3 scars paused prior to verification; repeat-failure rate |
| **Retaliation or blame shifting** against reporters, affected people, or reviewers | Role-level attribution (`verifier_role`, `authorized_by`) rather than punitive personal blame; explicit non-retaliation link | Appeal/report volume vs. retaliation complaints; reviewer override rate |
| **Privacy leakage** through public audit trails | Strict `internal_restricted` vs. `public_safe_summary` separation; `private_records_excluded: true` and `redaction_checked: true` | Redaction-check coverage (`100%` required before `public_safe_summary` export) |
| **Silent scope creep or v1.0 breakage** | Standalone schema linked via `related_ids.decision_id`; zero modification to `decision-record.schema.json` v1.0 | Zero regression failures on existing v1.0 `Decision Record` validation |

## 5. Candidate Draft Artifacts (Non-Normative Until Approved)

To make this evaluation concrete and testable without altering normative v0.3 rules, this proposal includes three **draft** companion artifacts:

- Draft JSON Schema: [`schemas/correction-scar.schema.json`](../../schemas/correction-scar.schema.json) (`record_version: "1.0-draft"`, strict `additionalProperties: false`).
- Draft Markdown checklist: [`templates/CORRECTION_SCAR_RECORD.md`](../../templates/CORRECTION_SCAR_RECORD.md).
- Fictional worked example: [`examples/community-resource-referral/correction-scar.example.json`](../../examples/community-resource-referral/correction-scar.example.json) (paired with fictional [`decision-record.example.json`](../../examples/community-resource-referral/decision-record.example.json), `CRR-PILOT-0042`).

## 6. Steward Approval Gate Before Implementation

Before moving from **Proposed** to normative implementation (target v0.4):

1. [ ] **Steward approval:** Life First steward reviews and approves the bounded design (`LFF-PROP-2026-002`) under [GOVERNANCE.md](../GOVERNANCE.md).
2. [ ] **Privacy and safety review:** Confirm `internal_restricted` vs. `public_safe_summary` boundaries and retention rules satisfy [THREAT_MODEL.md](../THREAT_MODEL.md) and domain obligations.
3. [ ] **Schema promotion:** Promote `schemas/correction-scar.schema.json` from `1.0-draft` to `1.0` and integrate into [DECISION_PROTOCOL.md](../DECISION_PROTOCOL.md) (Gates 5–6), [IMPLEMENTATION_GUIDE.md](../IMPLEMENTATION_GUIDE.md) (`LF-11`, `LF-13`), [toolkit.html](../../toolkit.html), and [TRANSPARENCY_REPORT.md](../../templates/TRANSPARENCY_REPORT.md).
4. [ ] **Pilot validation:** Exercise the draft template and schema in at least one tabletop or bounded shadow-mode repair drill ([PILOT_PLAN.md](../PILOT_PLAN.md)) without exposing any private operational records.
