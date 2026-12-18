# Life First Toolkit

Copy these templates into a project-specific evidence repository. Keep records concise, versioned, access-controlled, and proportionate to consequence. Do not place personal, confidential, classified, or exploit-enabling detail in a public repository.

## Planning and authorization

- [System intake](SYSTEM_INTAKE.md)
- [Impact and agency map](IMPACT_AND_AGENCY_MAP.md)
- [Evidence ledger](EVIDENCE_LEDGER.md)
- [Decision record](DECISION_RECORD.md)
- [Pilot charter](PILOT_CHARTER.md)
- [Control matrix](CONTROL_MATRIX.md)

## Measurement and learning

- [Metric card](METRIC_CARD.md)
- [Incident and repair record](INCIDENT_AND_REPAIR_RECORD.md)
- [Appeal and correction record](APPEAL_AND_CORRECTION_RECORD.md)
- [Public transparency report](TRANSPARENCY_REPORT.md)

## Change and provenance

- [Change proposal](CHANGE_PROPOSAL.md)
- [Provenance record](PROVENANCE_RECORD.md)

The JSON [decision-record schema](../schemas/decision-record.schema.json) supports machine-readable records. The Markdown template remains useful for discussion and review.

## Proposed additions (awaiting steward approval)

- [Correction scar evaluation proposal (LFF-PROP-2026-002)](../docs/PROPOSALS/correction-scars-audit-evidence.md) — bounded design evaluating intended-versus-actual divergence, pause, correction, verification, and residual limitations as a first-class audit artifact without exposing private or sensitive records.
- [Correction scar record (draft template)](CORRECTION_SCAR_RECORD.md) and [draft JSON schema](../schemas/correction-scar.schema.json).
- [Pilot governance controls and success thresholds evaluation proposal (LFF-PROP-2026-003)](../docs/PROPOSALS/pilot-governance-controls-thresholds.md) — evaluation of retention windows, audit hashes, routing categories, privacy-impact triggers, custody steps, append-only logging, dual review, decompression options, and measurable success thresholds requiring independent approval before execution; [draft JSON schema](../schemas/pilot-governance-gate.schema.json).
- [Scenario authorization and bounded abuse-test evaluation proposal (LFF-PROP-2026-004)](../docs/PROPOSALS/scenario-authorization-and-abuse-test.md) — evaluation of pre-execution authorization across all 11 lifecycle stages (`Observation` through `Abuse Test`) requiring independent approval before any execution; [draft JSON schema](../schemas/scenario-authorization.schema.json).
