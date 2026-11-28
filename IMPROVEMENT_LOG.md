# Improvement branch continuation

Branch: improvement. Never change main or use GitHub Actions or scheduled tasks. Keep commits cohesive and use regression evidence, not feature counts.

## Milestone 1 — replayable audit journal
- Version 3 persistent format with a baseline and operation log for saves, corrections, undo and alias changes. Read/write and backup paths integrated; older records migrate as baseline without invented history.
- Localized paginated change history; restore refuses even an otherwise empty ledger that retains audit history. Clear is explicit erasure. No cryptographic tamper-proof claim.
- Verification: 81 parser, 47 simulated UI handler, 2 offline callbacks passed in an isolated JS harness with mocked browser/Node APIs. Existing 500-case command matrix and 2,000-entry arithmetic reference remain included.
- Risks: storage size increases; older versions cannot open v3 data; native browser/Node/Docker and live voice validation are outstanding. Source archive and demo artifacts on this branch have not yet been regenerated.

## Next priorities
- Recovery/export of invalid raw records; bound oversized imports; improve stale destructive actions and multi-tab safety.
- Voice ambiguity alternatives and realistic multilingual coverage; accessibility; final package synchronization; device validation.
