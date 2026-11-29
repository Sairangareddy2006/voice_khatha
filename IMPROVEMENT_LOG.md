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

## Milestone 2 — fault recovery and destructive-operation safeguards
- Raw download for unreadable shop data, explicit candidate reconstruction from valid journal, stale clear/recovery guard, bounded imports. No automatic overwrite or authenticity claim.
- 81 parser, 50 simulated UI, 2 offline callbacks passed. Browser lock fallback is best effort, not cross-tab atomic. Native tests remain pending. Next: speech alternatives, accessibility, deployment/package sync.

## Milestone 3 — semantic speech-hypothesis verification
- Compare up to three recognizer alternatives using transaction/control fingerprints. Conflicting plausible alternatives require transcript selection and explicit action; choosing a transcript never writes. Equivalent commands retain fast path. Single-hypothesis engines remain supported.
- 81 parser, 52 simulated UI, 2 offline callbacks passed. Alternative confidence thresholds are heuristic and not calibrated with actual audio. Next: usability/accessibility and release packaging.

## Milestone 4 — fail-closed balances and historical arithmetic
- Hide stale financial displays on unreadable storage and refresh after failed writes. Validate every journal prefix within the exact paise bound in linear time. Explicitly distinguish customer-selection operands; reject invalid confidence values.
- 81 parser, 55 simulated UI, 2 offline callbacks passed. Native browser/Node/Docker verification remains outstanding.

## Milestone 5 — usable large account lists and safer offline updates
- Search-compatible balance filters, sorting and 30-row pagination; accessible focus styling and update status. Service worker no longer forces activation/claim; rejects partially cached paired assets.
- 81 parser, 56 simulated UI, 3 simulated offline callbacks passed. Native lifecycle and visual testing remain outstanding.

## Milestone 6 — calendar-aware read-only financial reporting
- Multilingual report commands and selector for yesterday, rolling seven calendar days and month to date; exact paise and transaction counts; local-date rollover, leap/year boundary, open-draft and corrupt-storage coverage.
- 83 parser, 57 simulated UI, 3 simulated offline callbacks passed. Reports use local calendar dates, not fixed 24-hour windows. Native browser validation remains outstanding.

## Milestone 7 — reproducible source release
- Deterministic, allowlisted ZIP builder and verifier with CRC, exact byte checks, static DOM/script/manifest checks, and regression tests. The source ZIP is generated from this source milestone; earlier PDF, video and editable deck remain historical.
- The application suite at a74f936 passed 143 isolated callbacks. Both additional release tests passed in the same isolate; native Node/Docker/real-device verification remains outstanding. No Actions, automation or main changes.

## Milestone 8 — private multilingual reminders and quantity safety
- Exact-account reminder previews, independent recipient language, no automatic messaging; stale or settled account safeguards. Explicit refusal of recognized unit-bearing item quantities that otherwise could be mistaken for money.
- Public READMEs reviewed: [GallaVoice](https://github.com/U-Gaurav187/GullaVoice), [Khata Vaani](https://github.com/anupriya2104/khata-vaani), [BolKhata](https://github.com/hasu7/Bolkhata), [Bol Hisaab](https://github.com/rishinavroop22/bol-hisaab), [BoliBill](https://github.com/mahalebhavesh25/bolibill), [Voice POS Bharat](https://github.com/ShivaGanesh1080-ops/voice-pos-bharat). Selected dialogue/intent/confirmation source inspected in Khata Vaani, Bol Hisaab and BoliBill. Rival claims not independently benchmarked; no rival code copied.
- 85 parser, 59 simulated UI and 3 simulated offline callbacks passed; structural release validation passed. Real microphones, browser and native Node/Docker still pending. Source ZIP needs regeneration after this milestone.

## Milestone 9 — accurate historical reports and running statements
- Previous calendar month across year and leap boundaries; refuse unsupported historical queries and ambiguous named daily totals. Chronological statement running balances and stale download review.
- 86 parser, 61 simulated UI and 3 simulated offline callbacks passed; structural release validation passed. Native Node/browser/Docker and live voice still pending.

## Milestone 10 — optional authenticated encrypted backups
- Native Web Crypto AES-256-GCM with PBKDF2 SHA-256 (600,000 iterations), random salt/nonce, strict bounded envelopes and authenticated metadata. Localized explicit export/restore UI, passphrase clearing, shared ledger validation/restore guard and coherent offline cache. Encryption protects exported files only, not browser storage. Lost passwords cannot be recovered.
- 86 parser, 63 simulated UI (crypto UI tests mock the engine), 4 simulated offline and 2 release callbacks passed. Three native Node 22 Web Crypto tests passed on the newly authored module and test file; verify Git blob identities against local tested bytes. Full native browser/Docker and real microphone verification remain outstanding.

## Milestone 11 — Telugu amount normalization and per-account daily queries
- Finite joined Telugu hundreds/thousands/lakh vocabulary, common Tenglish variants, honorific matching and explicit daily customer credit/repayment queries. Reject balance statements as transaction writes and unsupported returned-goods wording. Exact alias-aware daily totals.
- 88 parser, 64 simulated UI, 4 simulated offline and 2 structural release callbacks passed. Three native crypto tests remain applicable to unchanged matched blobs. Real spoken Telugu recognition remains unmeasured.

## Milestone 12 — reproducible multilingual development evaluation
- Original 61-transcript development corpus with exact slot/negative refusal metrics; narrow English credit-sale frame and Tenglish balance phrasing fixes. Baseline main 31/61, current 61/61; strict exact 30/61 vs 60/61. This is not held-out or audio evaluation and does not establish rival superiority.
- 162 isolated callbacks passed (including 2 evaluation callbacks); 3 native crypto tests apply to unchanged matched blobs. Release archive requires resynchronization.

## Milestone 13 — backward compatibility and stale-screen protection
- Preserve historical Telugu account keys, normalize honorifics in queries only. Recheck storage on focus, decode the exact checked snapshot, hide stale review projections, clear obsolete receipt/balance messages when storage changes or fails.
- 164 isolated callbacks passed; 61/61 development outcomes retained. Three native crypto tests still apply to unchanged blobs. Native browser/Docker and audio remain outstanding.

## Milestone 14 — ambiguous monetary context protection
- Refuse recognized unsupported future, repetition, refund, third-party and arithmetic wording (including native digit arithmetic); recognize explicit advance payment and polite endings without altering the stored customer identity.
- 167 isolated callbacks passed, including the existing 61-case development corpus. Native crypto tests remain applicable to unchanged blobs; browser/audio/Docker not verified.

## Milestone 15 — FIFO credit aging estimate
- Alias-aware integer-paise remaining credit allocation, local calendar age buckets including future/unknown, oldest-unpaid sorting and three-language voice/dashboard access. No invoice allocation or due-date claim.
- 170 isolated callbacks passed, including 1,500-entry reconciliation stress case. Native crypto unchanged. Native browser and audio outstanding; source archive needs refresh.

## Milestone 16 — restore-compatible storage capacity
- Accurate allocation-free UTF-8 size measurement, compact backup export, visible restore limit, refusal of growing un-restorable snapshots, preservation of original data and draft on oversized migration. Practice-mode export guard.
- 173 isolated callbacks passed. Native crypto unchanged. Browser quota may be lower than the import limit; browser/audio/Docker unverified.

## Milestone 17 — counter privacy and storage persistence
- Optional quiet mode suppresses financial readback, cancels active hands-free sessions and propagates across tabs. Browser persistence status and explicit permission request; no guarantee against deletion. Practice mode does not request persistence.
- 175 isolated callbacks passed; browser speech and persistence APIs simulated. Native crypto blobs unchanged; real browser, audio and Docker remain outstanding.

## Milestone 18 — dialogue account binding and background privacy
- Reject correction questions or foreign units; require an existing review, preserve settlement semantics, refresh and recheck the bound account before applying a correction or amount follow-up. Stop all speech capture and readback on page hiding.
- 179 isolated callbacks passed, including cross-tab relinking and simulated visibility transitions. Native browser/audio/Docker remain outstanding. Source archive needs refresh.

## Milestone 19 — reconciled financial period positions
- Local-calendar opening/closing positions separated into positive dues and unrelated advances, exact net movement, localized dashboard, read-only alias-aware calculations and storage failure handling.
- 181 isolated callbacks passed. Native browser/audio/Docker remain outstanding. Source archive needs refresh.

## Milestone 20 — snapshot-bound destructive operations
- Bind correction and undo reviews to the exact reviewed snapshot, including journal history, preventing identical-record replacement races. Prevent manual editing of full-settlement drafts. Refresh customer history on selection.
- 184 isolated callbacks passed; source archive needs refresh. Browser/audio/Docker outstanding; no Actions or main modifications.

## Milestone 21 — daily credit and collection trends
- Exact integer-paise local-calendar breakdown with idle days, localized accessible table, aggregate CSV refreshed from storage, and practice/corruption guards. No customer names in summary export.
- 186 isolated callbacks passed; source archive needs refresh. Browser/audio/Docker outstanding; no Actions or main modifications.

## Milestone 22 — bounded single-instruction transcripts
- Reject oversized, multi-line, control-character and ambiguous separated customer inputs before tokenization or financial review. Preserve ordinary grouped currency and regional script handling. Keep open review unchanged on rejected input.
- 188 isolated callbacks passed; native browser/audio/Docker outstanding. Source archive needs refresh.
