# Changelog

All notable public changes are recorded here. Dates use ISO 8601.

## Per-artifact Civic AI Canon contribution proposal — 2026-12-18

### Added

- Added the scoped evaluation and per-artifact contribution proposal (`LFF-CANON-2026-001`) in [docs/PROPOSALS/civic-ai-canon-decision-record.md](docs/PROPOSALS/civic-ai-canon-decision-record.md) proposing [schemas/decision-record.schema.json](schemas/decision-record.schema.json) (with companion [templates/DECISION_RECORD.md](templates/DECISION_RECORD.md) and fictional [examples/community-resource-referral/decision-record.example.json](examples/community-resource-referral/decision-record.example.json)) under MIT permission, mutual sovereignty, zero private thread material, and bidirectional provenance, explicitly gated on deliberate steward approval.
- Added automated validation in [tests/public-artifacts.test.mjs](tests/public-artifacts.test.mjs) verifying the proposal's public-permission, sovereignty, bidirectional-provenance, and pending-decision invariants.

### Changed

- Recorded the pending proposal entry in [PROVENANCE.md](PROVENANCE.md), added external per-artifact contribution governance boundaries in [docs/GOVERNANCE.md](docs/GOVERNANCE.md), and linked the pending proposal in [governance.html](governance.html).

## No-unilateral-exception-authority safeguard — 2026-12-18

### Added

- Recorded the public artifact audit in [docs/AUDITS/no-unilateral-exception-authority.md](docs/AUDITS/no-unilateral-exception-authority.md) and added automated artifact, schema, and link-integrity tests in [tests/public-artifacts.test.mjs](tests/public-artifacts.test.mjs).
- Added optional `authorization.unilateral_exception_prohibited` (`const: true`) attestation support to [schemas/decision-record.schema.json](schemas/decision-record.schema.json) and populated it in [examples/community-resource-referral/decision-record.example.json](examples/community-resource-referral/decision-record.example.json).

### Changed

- Codified the explicit rule across [FRAMEWORK.md](FRAMEWORK.md), [docs/CHARTER.md](docs/CHARTER.md), [docs/DECISION_PROTOCOL.md](docs/DECISION_PROTOCOL.md), [docs/GOVERNANCE.md](docs/GOVERNANCE.md), [docs/IMPLEMENTATION_GUIDE.md](docs/IMPLEMENTATION_GUIDE.md), [docs/THREAT_MODEL.md](docs/THREAT_MODEL.md), [docs/FAQ.md](docs/FAQ.md), [docs/GLOSSARY.md](docs/GLOSSARY.md), [templates/CONTROL_MATRIX.md](templates/CONTROL_MATRIX.md), [templates/DECISION_RECORD.md](templates/DECISION_RECORD.md), [examples/README.md](examples/README.md), and the public site (`framework.html`, `governance.html`, `implementation.html`, `casebook.html`): compassion or protective intent may trigger bounded evidence preservation and emergency escalation to an authorized human or service, but never unilateral bypass of law, policy, safeguards, or another person's sovereignty.

### Safeguard impact

- Strengthened non-negotiable safeguard boundaries and prohibited-practice rules without weakening any existing control or breaking backward compatibility with `record_version: "1.0"` decision records.

## Website navigation — 2026-09-07

### Changed

- Kept primary navigation visible in the top toolbar on all six website pages, with wrapping links on smaller screens in place of the Menu dropdown.

- Aligned card links, tightened toolkit instruction spacing, and based section-link spacing on the current toolbar height.

## Documentation clarification — 2026-08-09

### Changed

- Recorded the agreed hybrid collaboration model: Life First remains independent while selected public artifacts may be deliberately proposed or contributed to Civic AI Canon with bidirectional provenance.
- Updated collaborator credits to **Chris Blask — QuietWire** and **Lumina — Civic AI, QuietWire**.
- Distinguished the Civic AI Canon origin from its QuietWire-maintained mirror and pinned reviewed document references to a public revision.
- Aligned the repository and public-site quotation scope and added a compact permissions record for statements, private material, and future joint contributions.

### Safeguard impact

- Tightened provenance, permission, and non-affiliation boundaries without changing the normative framework, casebook, or operational safeguards.

## [0.3.0] — 2026-08-07

### Added

- A cross-domain fictional casebook with two religion-and-belief cases plus mental-health support, national-security decision support, dangerous machinery, Antarctica, the high Arctic, an orbital station, a lunar habitat, and a crewed Mars mission.
- Domain-specific roles, decision-cycle walkthroughs, boundaries, pause conditions, measures, counter-metrics, artifacts, and non-substitution disclaimers.
- Public reference points for human rights, health governance, hazardous-energy control, AI risk management, public defense policy, Antarctic contingency planning, and spaceflight oversight.

### Changed

- Expanded the public site and repository navigation from one worked example to a multi-domain case library.
- Clarified that remote conditions, communications delay, urgency, and mission pressure do not expand AI authority.

### Safeguard impact

- Added explicit prohibitions against religious profiling, automated diagnosis or coercive crisis action, autonomous force authorization, replacement of engineered interlocks, and AI-only mission or life-support decisions.
- No existing safeguard was removed or weakened.

## [0.2.0] — 2026-08-07

### Added

- Normative commitments, operating cycle, risk tiers, required records, pause conditions, and scoped conformance rules.
- Charter, governance model, decision protocol, implementation guide, pilot plan, metrics guide, threat model, glossary, and FAQ.
- Reusable templates for intake, impact mapping, evidence, decisions, pilots, metrics, incidents, appeals, changes, and provenance.
- Machine-readable decision-record schema and a fully fictional worked example.
- Expanded accessible public site and documentation navigation.

### Changed

- Reframed the repository from a minimal scaffold to a usable public working draft.
- Strengthened contribution and provenance requirements.

### Safeguard impact

- Added mandatory pause conditions, risk-based review, appeals, rollback, incident readiness, anti-retaliation, and limits on conformance claims.
- No existing safeguard was removed or weakened.

## [0.1.0] — 2026-08-05

- Published the original clean public scaffold, core principles, contribution guidance, provenance record, and GitHub Pages site.
