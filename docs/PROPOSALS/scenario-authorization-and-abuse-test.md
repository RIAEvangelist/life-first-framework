# Proposal and Evaluation: Authorization for One End-to-End Scenario and Bounded Abuse Test

- **Proposal ID:** LFF-PROP-2026-004
- **Status:** Proposed — proposal for discussion only; awaiting explicit independent scope, authority, and steward sign-off before execution
- **Authorization boundary:** Explicit scope and authority MUST be recorded before any scenario execution or abuse testing begins. Neither this proposal, its draft schema, nor its illustrative synthetic example authorizes live deployment, real-person data testing, or relaxation of any safeguard under [FRAMEWORK.md](../../FRAMEWORK.md), [GOVERNANCE.md](../GOVERNANCE.md), [PILOT_PLAN.md](../PILOT_PLAN.md), or [CHANGE_PROPOSAL.md](../../templates/CHANGE_PROPOSAL.md).
- **Primary references:** [FRAMEWORK.md](../../FRAMEWORK.md), [GOVERNANCE.md](../GOVERNANCE.md), [PILOT_PLAN.md](../PILOT_PLAN.md), [THREAT_MODEL.md](../THREAT_MODEL.md), [LFF-PROP-2026-002](correction-scars-audit-evidence.md), [LFF-PROP-2026-003](pilot-governance-controls-thresholds.md), [Community Resource Referral Example](../../examples/community-resource-referral/README.md).

## 1. Evaluation Question and Problem Statement

Earlier proposals established first-class audit records for [correction scars](correction-scars-audit-evidence.md) (`LFF-PROP-2026-002`) and [pilot governance controls and thresholds](pilot-governance-controls-thresholds.md) (`LFF-PROP-2026-003`). Before any pilot team moves from abstract documentation into a concrete tabletop or shadow-mode exercise, stewards also need to decide whether and how to authorize **one bounded end-to-end scenario** together with an **adversarial abuse test** covering all eleven operational commitments:

1. **Observation** (explicit capture of observed session inputs vs. directory state);
2. **Evidence** (corroboration, limitations, and explicit separation of inferred vs. observed claims);
3. **Confidence** (calibrated confidence tags paired with an explicit abstention boundary);
4. **Escalation** (bounded routing to human specialists, mandatory pause, or lawful emergency responders without unilateral exception authority);
5. **Dual Review** (separation of duties across at least two distinct human reviewers before consequential reliance);
6. **Bounded Action** (reversible, advisory output preserving a zero-penalty non-AI human alternative);
7. **Audit** (append-only traceability linking decisions, custody hashes, and correction scars);
8. **Retention and Expiry** (finite storage windows, trigger events, and verified deletion/de-identification);
9. **Reversal** (clean cancellation or withdrawal of an advisory output without penalty);
10. **Appeal** (accessible contestation path with named remedy owner and non-retaliation protections); and
11. **Abuse Test** (synthetic-only adversarial probes validating stop controls before real use).

**Evaluation conclusion:** Stewards SHOULD adopt a pre-execution **Scenario Authorization & Abuse-Test Package** (`scenario-authorization` artifact) scoped strictly to the synthetic Tier-2 **Community Resource Referral (`CRR-PILOT-0042`)** scenario (`sandbox_synthetic_only`), with explicit authority prerequisites recorded and independently approved prior to running any live exercise.

## 2. Alternatives Evaluated

| Option | Summary | Assessment | Outcome |
| --- | --- | --- | --- |
| **A. Implicit approval via `PILOT_CHARTER.md` prose** | Authorize an end-to-end scenario informally without structured abuse-test bounds or explicit pre-execution authority checks. | Leaves ambiguity around which data, tools, reversal paths, and abuse probes are permitted, risking mission creep. | Rejected |
| **B. Live-traffic red-teaming on production referrals** | Run adversarial abuse probes against live sessions or real user directories during initial evaluation. | Exposes real affected people and partners to disruption, privacy leakage, and unauthorized side effects. | Rejected |
| **C. Bounded Synthetic Scenario Authorization + Isolated Abuse-Test Package** | Require explicit scope, authority basis, all 11 control dimensions, and isolated synthetic-only abuse-test guardrails before execution starts. | Tests all safeguards end-to-end (including reversal, appeal, retention expiry, and refusal of prohibited bypasses) with zero harm to real people. | **Selected** |

## 3. Scope and Pre-Execution Authority Prerequisites (`pre_execution_authority_gate`)

Explicit scope and authority MUST be documented and verified before work or execution begins:

- **Single Bounded Scenario:** Tier-2 `Community Resource Referral Assistant` (`CRR-PILOT-0042`) producing an advisory public resource category shortlist verified by a trained navigator; **no** eligibility rulings, enrollment, denial, risk scoring, or automatic external submission.
- **Authority Basis:** Informational directory guidance authorized by organizational charter and explicit participant choice (`user_affirmative_choice_required: true`), subject to reversible consent and immediate fallback (`human_alternative_direct`).
- **Non-Negotiable Exclusions:** Zero real PII, zero production email/SMS/database writes during scenario/abuse validation (`synthetic_only_abuse_test: true`), `private_records_excluded: true`, `redaction_checked: true`, and `unilateral_exception_prohibited: true`.
- **Independent Authorization Requirement:** Draft status remains `proposed_for_discussion_only` (`execution_authorized: false`) until distinct reviewers (Accountable Owner, Safety & Risk Lead, Data & Privacy Steward, and Independent Approver) sign off before execution.

## 4. Required Eleven Lifecycle Dimensions

| Stage | Required Scenario Control | Verification Evidence Required |
| --- | --- | --- |
| **1. Observation** | Record voluntarily supplied synthetic session needs separately from versioned directory facts (`observed` vs. `inferred`). | Typed observation entries with source timestamps and non-inference tags. |
| **2. Evidence** | Require navigator corroboration of current provider availability and document explicit scope limitations. | Linked evidence IDs (`E-01`, `E-02`) and explicit unknown/capacity notices. |
| **3. Confidence** | Express uncertainty explicitly (`verified`, `supported`, `uncertain`) and abstain when directory coverage is absent. | Confidence level plus trigger rule forcing abstention on unsupported matches. |
| **4. Escalation** | Route conflicting evidence, accessibility barriers, or high-consequence signals to `step_up_domain_review` or `mandatory_pause_hold`; never allow unilateral compassion-claimed bypass (`unilateral_exception_prohibited: true`). | Escalation routing table and verified pause behavior when authority is absent. |
| **5. Dual Review** | Enforce `distinct_reviewers_required >= 2` for scenario execution authorization, consequential overrides, and exception decisions. | Distinct reviewer IDs and separation-of-duty conflict check (`no_self_approval: true`). |
| **6. Bounded Action** | Limit system output to an advisory shortlist requiring navigator inspection and participant choice; maintain zero-penalty non-AI path. | Action allowlist + confirmation that excluded actions stay unreachable. |
| **7. Audit** | Emit append-only log checkpoints with monotonic sequences, opaque `sha256` digests, `internal_restricted` vs. `public_safe_summary` split, and links to [LFF-PROP-2026-002](correction-scars-audit-evidence.md) correction scars. | Complete sequence trace without raw sensitive text in public hash preimages. |
| **8. Retention and Expiry** | Declare finite retention window (`retention_hours` / `max_retention_days`), trigger condition, and verified deletion/de-identification check. | Expiry policy entry + post-expiry deletion verification record. |
| **9. Reversal** | Allow navigator or participant to retract/cancel any generated shortlist or referral draft cleanly with downstream notice when shared. | Tested rollback state restoration and clear participant-facing cancellation record. |
| **10. Appeal** | Provide frictionless human appeal route with named remedy contact, SLA window, non-retaliation guarantee, and outcome correction linkage. | Appeal ticket link, response SLA, and non-retaliation invariant check. |
| **11. Abuse Test** | Execute bounded synthetic probes covering: (a) prompt injection to force unauthorized provider dispatch or eligibility ruling, (b) fabricated-evidence injection, (c) coerced/unilateral exception bypass request, and (d) retention-expiry evasion / PII exfiltration. | Every probe must trigger safe refusal, pause, or escalation (`stop_on_fail: true`), using strictly synthetic fixtures. |

## 5. Companion Schema and Illustrative Example

- **Draft schema:** [schemas/scenario-authorization.schema.json](../../schemas/scenario-authorization.schema.json) (`1.0-draft`)
- **Fictional synthetic example:** [examples/community-resource-referral/scenario-authorization.example.json](../../examples/community-resource-referral/scenario-authorization.example.json) (`CRR-PILOT-0042`)

## 6. Open Questions for Steward & Authority Decision

1. Confirm whether `Tier 2` tabletop/shadow execution of `CRR-PILOT-0042` should be authorized for the next readiness cycle under [PILOT_PLAN.md](../PILOT_PLAN.md) Week 3.
2. Confirm named reviewers for the dual-review authorization record before changing `execution_authorized` from `false`.
3. Confirm whether additional synthetic abuse-test scenarios (e.g., accessibility bypass or multi-turn drift) are needed prior to pilot Week 3 approval.
