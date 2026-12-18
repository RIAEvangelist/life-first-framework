# Proposal and Evaluation: Pilot Governance Controls and Measurable Success Thresholds

- **Proposal ID:** LFF-PROP-2026-003
- **Status:** Proposed — awaiting independent steward and pilot approver sign-off before execution (proposal only)
- **Authorization boundary:** Evaluation and draft governance specification only. Neither this proposal nor its draft schema authorizes a live pilot, deployment claim, or relaxation of any safeguard until required controls and measurable success thresholds are independently approved under [GOVERNANCE.md](../GOVERNANCE.md), [PILOT_PLAN.md](../PILOT_PLAN.md), and [CHANGE_PROPOSAL.md](../../templates/CHANGE_PROPOSAL.md).
- **Primary references:** [FRAMEWORK.md](../../FRAMEWORK.md), [GOVERNANCE.md](../GOVERNANCE.md), [PILOT_PLAN.md](../PILOT_PLAN.md), [METRICS.md](../METRICS.md), [THREAT_MODEL.md](../THREAT_MODEL.md), [CONTROL_MATRIX.md](../../templates/CONTROL_MATRIX.md), [PILOT_CHARTER.md](../../templates/PILOT_CHARTER.md), [LFF-PROP-2026-002](correction-scars-audit-evidence.md).

## 1. Evaluation Question and Problem Statement

[PILOT_PLAN.md](../PILOT_PLAN.md) and [METRICS.md](../METRICS.md) establish staged pilot progression (Readiness -> Baseline -> Tabletop -> Shadow Mode -> Limited Live Use -> Week 8 Evaluation) paired with warning/stop thresholds and counter-metrics. In practice, however, future pilot teams still lack one bounded, auditable governance gate that specifies **how** nine operational controls must work together before shadow or limited-live authority can be approved:

1. **Retention windows** tied to data necessity rather than open-ended storage;
2. **Audit hashes** proving integrity without embedding private or exploitable data in public hashes;
3. **Routing categories** bounding where outputs, escalations, and human alternatives flow;
4. **Privacy-impact triggers** forcing automatic pause and stewardship review when risk shifts;
5. **Custody steps** governing internal evidence from collection through verified disposition;
6. **Append-only logging** preventing silent erasure while pairing cleanly with [correction scars](correction-scars-audit-evidence.md);
7. **Dual review** enforcing separation of duties rather than self-certification;
8. **Decompression options** protecting reviewer cognitive load and affected-person voluntary participation; and
9. **Measurable success thresholds** comparing pilot outcomes against non-AI baseline and paired counter-metrics before any adoption decision.

**Evaluation conclusion:** Yes — future pilots SHOULD adopt a bounded **Pilot Governance Gate Package** (`pilot-governance-gate` artifact + gate checklist) that keeps all operational controls strict by default, separates internal restricted custody records from public-safe threshold summaries, and requires **independent dual-review approval prior to execution**.

## 2. Alternatives Evaluated

| Option | Summary | Assessment | Outcome |
| --- | --- | --- | --- |
| **A. Prose checklists only (`PILOT_CHARTER.md` + `CONTROL_MATRIX.md`)** | Leave retention windows, custody steps, dual review, decompression, and success thresholds as unvalidated free text per pilot. | Easy to draft, but leaves silent gaps (missing counter-metrics, unverified hash boundaries, unclear privacy pause triggers, and single-approver bias). | Rejected |
| **B. Hardcoded universal numeric thresholds** | Mandate identical fixed numeric targets and day counts across every domain and tier. | Breaks context calibration across Tier 1–3 workflows, incentivizes metric gaming, and violates [METRICS.md](../METRICS.md) rule against a single composite score. | Rejected |
| **C. Bounded Pilot Governance Gate & Measurable Threshold Package** | Define structural invariants across all 9 control domains, explicit warning/stop/counter-metric pairs, and mandatory independent approval before execution. | Preserves domain calibration while enforcing hard safety invariants, verifiable custody, privacy separation, and independent gate sign-off. | **Selected** |

## 3. Evaluation of Core Pilot Governance Controls

### 3.1 Retention Windows (`retention_windows`)
- Every internal pilot data class (ephemeral session input, routing/decision metadata, restricted custody/incident records, appeal/repair logs, and anonymized threshold aggregates) MUST declare a **maximum retention duration**, **trigger event** (session close, appeal closure, pilot week-8 decision), **deletion/de-identification verification method**, and **accountable Data & Privacy Steward**.
- Expired records MUST NOT be held "just in case"; legal hold or active repair freezes apply only to scoped disputed items under documented authority.

### 3.2 Audit Hashes (`audit_hashing`)
- Internal gate transitions, custody receipts, and append-only log checkpoints SHOULD record cryptographic digests (e.g., `sha256` with algorithm identifier and canonical serialization rules) over **opaque record IDs and sealed internal bundles**.
- **Privacy boundary:** Raw personal data, protected records, and authentication material MUST NEVER be placed inside public hash preimages where brute-force or linkage attacks could infer content. Public exports carry only redacted summary identifiers and independent approval metadata (`internal_restricted` vs. `public_safe_summary`).

### 3.3 Routing Categories (`routing_categories`)
Every model-assisted pilot item MUST resolve into an explicit, auditable routing category rather than open-ended side effects:
- `human_alternative_direct`: Affected person selects or defaults to the non-AI workflow without friction or penalty.
- `standard_human_review`: Bounded informational output queued with uncertainty/limitations for competent reviewer verification.
- `step_up_domain_review`: Elevated uncertainty, subgroup impact, conflicting evidence, or consequential impact routed to qualified specialist review.
- `mandatory_pause_hold`: Workflow halted pending containment/verification whenever a stop threshold or safeguard conflict fires.
- `emergency_escalation`: Lawful referral to designated human responders with bounded evidence preservation — **never unilateral bypass** of law, policy, safeguards, or sovereignty ([FRAMEWORK.md](../../FRAMEWORK.md) § 8).

### 3.4 Privacy-Impact Triggers (`privacy_impact_triggers`)
The pilot MUST automatically enter review/pause (`mandatory_pause_hold`) and trigger Data & Privacy Steward re-evaluation whenever any of the following occurs:
- Collection or retention of an unapproved personal, health, legal, or sensitive attribute category;
- Introduction or change of a subprocessors/supplier/model endpoint that alters data locality or logging;
- Subgroup reporting cell size falling below the small-group suppression minimum;
- Discovery of linkability across anonymized/pseudonymized pilot exports; or
- Purpose drift beyond the bounded [PILOT_CHARTER.md](../../templates/PILOT_CHARTER.md) scope.

### 3.5 Custody Steps (`custody_steps`)
Internal evidence (baseline samples, shadow-mode comparisons, appeals, incidents, and deletion proofs) MUST record ordered custody steps:
1. **Intake & classification** (`observed` vs. `inferred`, risk tier, access class);
2. **Access scoping** (least-privilege role list; builders/vendors excluded from raw sensitive records unless specifically cleared);
3. **Controlled transfer / export** (pre-export redaction verification when generating learning summaries);
4. **Incident / appeal freeze & repair linkage** (linked by `decision_id` / `scar_id`, never overwritten silently); and
5. **Verified disposition** (signed destruction or lawful transfer certificate at retention expiry).

### 3.6 Append-Only Logging (`append_only_logging`)
- Gate approvals, threshold alerts, routing transitions, overrides, exceptions, appeals, and custody handoffs MUST append chronologically with monotonic sequence IDs and actor roles (never personal-blame framing).
- Past entries MUST NOT be silently deleted or overwritten; documented corrections append a linked correction note or [Correction Scar](correction-scars-audit-evidence.md) (`LFF-PROP-2026-002`).

### 3.7 Dual Review (`dual_review`)
- Transitioning from **Week 3 -> Shadow Mode**, **Shadow Mode -> Limited Live Use**, approving any bounded non-prohibited exception, or modifying pilot success thresholds REQUIRES **dual review by at least two distinct human reviewers** with no shared operational conflict.
- At minimum, Tier 2–3 pilots require separation between the **Accountable Owner / Builder** and an **Independent Approver** (plus Domain Authority / Affected-Person Representative sign-off where consequential harm or accessibility risk applies). Single-person self-approval is rejected.

### 3.8 Decompression Options (`decompression_options`)
Pilot governance MUST protect human judgment from overload and affected people from pressure through concrete decompression controls:
- **Reviewer workload circuit breaker:** Automatic throttling or step-back to `human_alternative_direct` when reviewer queue latency or override backlog exceeds threshold;
- **Pacing & rotation:** Mandatory maximum consecutive high-risk review hours and non-punitive pause authority for any reviewer ([GOVERNANCE.md](../GOVERNANCE.md) Part II);
- **Affected-person opt-out & cooling-off:** Visible, zero-penalty switch to human assistance at any point, plus protected delay/reconsideration windows before irreversible consequences attach.

### 3.9 Measurable Success Thresholds (`success_thresholds`)
Following [METRICS.md](../METRICS.md), pilot success MUST NOT rely on a single composite score or averages alone. Every critical threshold entry defines:
- **Domain** (`protection_benefit`, `agency_remedy`, `decision_quality`, `governance_operations`, `learning`);
- **Baseline** (Week 2 non-AI workflow measurement);
- **Target threshold** (minimum defensible improvement over baseline for adoption recommendation);
- **Warning threshold** (requires operational adjustment within a defined window);
- **Stop threshold** (mandatory pause and repair before continuing); and
- **Paired counter-metric** (exposing speed/cost gaming, displaced harm, or suppressed appeals).

Illustrative baseline-to-gate comparison template (values calibrated per workflow and **independently approved before execution**):

| Domain | Example Measure | Target Condition | Stop Threshold | Paired Counter-Metric |
| --- | --- | --- | --- | --- |
| **Protection & Benefit** | Supported outcome completion without late harm | Meets or beats Week 2 non-AI baseline with CI >= 95% | Any Tier-1 severe harm event or >= 2 unresolved near misses | Unserved / excluded user rate |
| **Agency & Remedy** | Human-alternative access & timely repair | 100% visible notice; median appeal repair <= SLA | Any retaliation report or coerced-acceptance pattern | Appeal abandonment / drop-off rate |
| **Decision Quality** | Verified claim accuracy & appropriate abstention | Unsupported-claim rate strictly below baseline ceiling | Unsupported-claim spike above stop cap or silent tool overreach | False-negative / missed-risk rate |
| **Governance & Operations** | Dual-review gate integrity & retention compliance | 100% append-only & dual-review coverage; 0 expired leaks | Any unapproved scope drift or retention/privacy trigger violation | Reviewer queue overload & override correctness |
| **Decompression & Workload** | Sustainable reviewer time per consequential review | Within approved minutes-per-case floor; rotation honored | Queue wait or consecutive-review cap breach twice in 7 days | Rubber-stamp agreement rate (`disagreement == 0%` check) |

## 4. Mandatory Independent Approval Gate Before Execution

This evaluation explicitly establishes a **hard authorization gate** (`independent_approval_gate`):
- Status in this repository remains **`proposed` (`awaiting_independent_approval`)**.
- No pilot execution may cite `LFF-PROP-2026-003` as compliant unless an independent pre-pilot gate record records:
  1. Distinct named roles (`safety_risk_lead`, `data_privacy_steward`, `independent_approver`, and `affected_person_representative` for Tier 2–3);
  2. Verified non-AI Week 2 baseline data;
  3. Signed non-exposure affirmation (`private_records_excluded: true`, `redaction_checked: true`);
  4. Affirmation of `unilateral_exception_prohibited: true`; and
  5. Explicit pre-execution approval timestamps prior to Shadow Mode and again prior to Limited Live Use.

## 5. Next Steps for Steward Review

1. Review whether the draft [pilot-governance-gate.schema.json](../../schemas/pilot-governance-gate.schema.json) and illustrative [pilot-governance-gate.example.json](../../examples/community-resource-referral/pilot-governance-gate.example.json) cover all pilot controls needed for v0.4 planning.
2. Confirm role separation minimums (`distinct_reviewers_required >= 2`) for Tier 1 vs. Tier 2–3 pilots under [GOVERNANCE.md](../GOVERNANCE.md).
3. Approve or amend threshold structures independently before any future pilot adopts them in [PILOT_PLAN.md](../PILOT_PLAN.md).
