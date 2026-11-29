# Voice Khata presenter script and judge Q&A

Voice Khata is a voice-first udhaar ledger for kirana shopkeepers. This demo follows one customer from a ₹300 credit sale through a ₹100 repayment, then shows how to correct a misheard amount and discard a duplicate before it changes the ledger.

## Judging criteria

Voice Khata is for **Livelihoods and small business** at Scaler × Wispr Flow’s **India Runs on Voice**. The signed-in Round 2 dashboard allows one submission by **30 November 2026 at 11:59 p.m. IST**. It asks for a public GitHub repository that starts with Docker Compose and has no required secret keys. The other required items are a public or unlisted YouTube demo of at most three minutes and a text-readable PDF pitch deck. The hosted interactive demo is optional. The requirements also ask for approximately 300 or more lines of original code written during the hackathon. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

| Build brief | What judges can see or verify |
| --- | --- |
| Solve a specific problem | Record a credit sale and a partial repayment during a counter interaction. Ask for the customer’s balance and see ₹200. |
| Make the main flow voice-first | Start hands-free, then speak the sale, repayment, and balance query. Clear transactions save on the first command and read back the new balance. |
| Show a working prototype | Correct a draft amount and discard the duplicate before saving. The ₹200 balance survives reload. If the microphone fails, use the sample commands or enter a transaction manually. |
| Test with real users | See the three-shopkeeper pilot plan below. The timed stage-microphone rehearsal and shopkeeper sessions are still pending. |

## Latest build: additional judge checks

Keep the three-minute core demo focused on the shopkeeper's sale, repayment and recovery journey. For follow-up questions, the current build also supports:

| Check | Expected result |
| --- | --- |
| Say “total outstanding” | Separate all-customer dues from advances; do not net one customer's advance against another customer's debt. |
| Say “Settle balance for Sharma ji” | Review the exact saved amount before confirmation; cancel if another tab changes that balance. |
| Say “Sharma ji paid only ₹100 with UPI today” | Use the existing customer and correct rupee amount. Payment method words do not become a new customer name. |
| While reviewing an entry, speak a different complete transaction | Preserve the original draft; require explicit edit, discard or confirmation. |
| Enable Voice transaction safety → Confirm every spoken transaction | Even clear microphone transactions require review. Turn this off for the original quick-mode timed rehearsal. |
| Search for a linked customer spelling, then open the account statement in the shop ledger | Show only the selected customer's transactions; preview or download locally with no automatic sharing. |

At stable main source commit `11b7a4e`, 127 regression callbacks passed in an isolated JavaScript harness (81 parser, 44 simulated UI handler, 2 offline). The suite includes a 500-case adversarial command matrix and a deterministic 2,000-entry arithmetic check against BigInt. These are software regression results, not microphone word-error rates or real-user usability scores. Repeat native Node, Docker and live-device checks before final submission. The source ZIP should match the current build; the recorded video and PDF may depict an earlier build.

## Improvement branch judge checks

The dedicated improvement branch adds a replay-verified local change journal with undo and full correction history, explicit reconstruction of damaged active snapshots from the journal, alternate-speech-hypothesis disagreement checks, balance filters, and calendar-aware financial reports. These capabilities are software-tested; they are not evidence of live microphone accuracy or cryptographic tamper-proofing. Keep the core demo short and show these features during Q&A.

At source commit `a74f936`, the isolated test harness passed 143 callbacks (83 parser, 57 simulated UI, 3 simulated offline). For the synchronized release, run `node --test` and `node scripts/release.js --check` from a checkout with the submission archive. A waiting app update requires finishing drafts and closing old tabs. Do not open an older build against migrated version 3 data. Native Node, Docker and live microphone validation of this branch are still outstanding.

## Private reminder follow-up

Ask “prepare payment reminder for Sharma ji” after recording a fictional balance in practice mode. The app prepares a local draft, supports an independent Hindi/Telugu/English recipient language, and never sends it. It refuses a settled balance and spoken product quantities such as “Ravi took 2 kg rice”; the latter is deliberately not a rupee entry. Do not claim itemized billing or automatic messaging.

## Latest verified evidence — improvement branch

The same 61 original, targeted development transcripts produced 31 correct outcomes on stable main and 61 correct outcomes on the improved parser. Strict slot matching was 30/61 versus 60/61; the remaining case is explicitly refused by the multiple-amount path. Unsafe examples refused: 9/14 versus 14/14. Four unsafe cases on main produced non-null transaction candidates; the improvement branch produced none. These are deliberately targeted development examples, not independent or live microphone accuracy results.

Source commit `8603011`: 164 isolated test callbacks passed (89 parser, 67 simulated UI, 4 simulated offline, 2 release, 2 evaluation). Three separate native Node 22 Web Crypto tests passed, and their exact source/test blob identities were checked. Optional encrypted backup exports use AES-256-GCM and PBKDF2; live browser storage is not encrypted. The local journal detects inconsistent snapshots, not a malicious rewrite of all browser data.

For Q&A: demonstrate a Telugu compound amount, a read-only daily account query, a private reminder with recipient language selection, and an encrypted backup in a separate shop profile. Keep the original three-minute voice-first story focused. No rival runtime ranking is established. The older video/deck remain historical; full native browser/Docker and physical microphone tests are outstanding.

## Further verified engineering — 3a7f4ec

175 isolated test callbacks passed (94 parser, 73 simulated UI, 4 simulated offline, 2 release, 2 evaluation). Three previously native-tested Web Crypto checks still apply to unchanged crypto/test blobs. The original targeted 61-transcript benchmark remains passing.

New Q&A demonstrations: reject “Ravi paid 100 twice”, then record an explicit advance; open the credit aging estimate (oldest credit allocated first, not an invoice due date); enable quiet counter mode to suppress spoken responses; inspect the compact backup capacity and optional persistent storage permission. The aging computation reconciles exactly to positive outstanding balances, with a seeded 1,500-entry stress test. Browser quota may be lower than the 8 MiB import limit, persistence cannot prevent deliberate deletion, and quiet mode does not guarantee local microphone processing. The full browser/Docker/audio path and old deck/video remain unverified or historical as noted above.

## Further verified dialogue and financial reporting — 8257d55

181 isolated callbacks passed (96 parser, 77 simulated UI, 4 simulated offline, 2 release, 2 evaluation). Three previously native-tested cryptography checks remain applicable to unchanged source/test blobs. The existing targeted 61-transcript benchmark remains passing.

For Q&A, show a refused question-shaped amount correction, the unchanged full-settlement review, and opening/closing credit positions with advances displayed separately. Incomplete payment follow-ups are refused after a linked account changes; hiding the page stops microphone recognition and spoken replies. Period positions are reconstructions using current corrected entries and current linked names, not historical audit snapshots or revenue reports. Full browser, Docker, microphone and independent competitor validation remain outstanding.

## Further verified safeguards and daily collection trends — bc8a52b

188 isolated callbacks passed (98 parser, 82 simulated UI, 4 simulated offline, 2 release, 2 evaluation). Three previously native-tested cryptography checks remain applicable to unchanged source/test blobs. The targeted 61-transcript evaluation remains passing.

For Q&A, demonstrate a daily credit/repayment breakdown with zero-activity days and aggregate CSV without customer names, refusal of multi-command or oversized transcripts, and prevention of stale correction/undo after a transaction is replaced. Full-settlement reviews cannot be edited into partial payments. Historical reports reconstruct current corrected records and aliases; they are not total revenue or historical audit snapshots. Browser, Docker, physical microphone, and independent competitor testing remain outstanding.

## Before presenting

Run the server from the project directory. This is the Python 3 command for Windows.

```powershell
py -3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

Open the [practice ledger](http://localhost:3000/?practice=1) in Chrome. If a previous rehearsal left sample entries, use **Ledger data → Reset practice ledger**. Use the same profile and URL throughout. Select **English** for the screen labels below and check the presentation microphone. If a saved receipt shows the wrong details, use **Undo**. If the app opened a draft, use **Edit proposal** or **Discard**.

Tap the microphone for each spoken command or start hands-free once. A clear sale or repayment saves immediately. Check the receipt before moving on. If recognition fails, or the sale, repayment, or balance query is unfinished at **0:30**, **0:55**, or **1:20** respectively, switch to the built-in sample commands for the remaining steps. Tap **Stop hands-free** or **Stop listening** if active. Discard any unfinished draft and check the latest receipt before clicking a money shortcut. Say “I’ll use the built-in sample commands” and open **No microphone? Try demo commands**. The sale and repayment shortcuts save the labeled amounts directly. The recovery sample opens a draft for review.

If hands-free mode passes the device rehearsal, use **Start hands-free** for the sale, repayment, and balance question. Let the app finish speaking before the next command. Say **“stop hands-free”** after the balance reply before resuming presenter narration.

If **Microphone language** is set to Hindi, use **“माइक बंद करें”** to stop. When an exceptional transaction opens a draft, the app shows its confirmation command in the microphone language.

For the Hindi correction segment, say **“राशि बदलकर सौ कर दो”**, check the ₹100 preview, then say **“इसे छोड़ दो”** to discard the draft. The saved balance should stay ₹200.

## Three-minute presenter script

These are stage time targets. The measured browser checks below exclude speaking and recognition.

| Time | Say and do | Expected screen |
| --- | --- | --- |
| 0:00–0:15 | “You’re bagging groceries for one customer when Sharma ji hands you ₹100 toward his udhaar. The next customer is already waiting. What’s still on Sharma ji’s account? Let me show you.” | Fresh ledger with **No entries yet**. |
| 0:15–0:40 | “Earlier, he took ₹300 of groceries on credit.” Say **“Sharma ji ne 300 ka saman liya, udhaar likh do”**. Check the receipt. Fallback button **Credit sale · ₹300**. | **Credit sale**, **Sharma Ji**, **Amount recorded ₹300**, **Balance after entry ₹300**. |
| 0:40–1:05 | “Now I record the ₹100 he just handed me.” Say **“Sharma ji ne 100 rupaye diye”**. Fallback button **Repayment · ₹100**. Point to the recorded amount and the new balance. | **Repayment**, **Sharma Ji**, **Amount recorded ₹100**, **Balance after entry ₹200**. |
| 1:05–1:30 | Say **“Sharma ji ka kitna baaki hai?”**. Fallback button **Check Sharma Ji’s balance**. “He still owes ₹200.” | The reply and customer row both show **₹200**. Today’s totals show **₹300 credit given** and **₹100 received**. |
| 1:30–2:05 | “What if the microphone hears a thousand instead of a hundred?” Open **Fix a misheard ₹1,000 repayment**. Point to the **₹800 advance** the draft would create. If the microphone is responding promptly, ask **“Sharma ji ka kitna baaki hai?”** while the draft is open. Then say **“change amount to 100”**. With the fallback, choose **Edit proposal**, change the amount to **100**, then choose **Review changes**. “That would leave ₹100 due. This is a duplicate, so I’ll discard it.” Tap **Discard**. | The optional query returns **₹200 due** and the draft stays open. The proposed amount changes from **₹1,000** to **₹100**. The preview changes from an **₹800 advance** to **₹100 due**. The saved customer balance stays **₹200** throughout. |
| 2:05–2:30 | Refresh with **Ctrl+R**. “The ledger is saved in this browser profile. That’s why it survives a refresh. In the shop ledger, I can also download a backup.” | The customer row still shows **₹200**, and the language stays on **English**. The daily totals still show **₹300 given** and **₹100 received**. |
| 2:30–3:00 | “Next I’ll watch three kirana shopkeepers try this at their own counters with fictional accounts. I’ll ask each to record a sale, a partial repayment, and one correction in their usual language. I’ll note where the saved details differ from what they intended and where they ask for help.” | Leave the verified **₹200** on screen. |

## Judge Q&A

**Can a shopkeeper mix languages?** The browser uses the **Microphone language** setting. You can keep English controls while selecting Hindi recognition. The parser accepts tested Telugu, Hindi, English, and mixed transcripts. If a repayment name has no exact match, the review offers up to three accounts and puts close spellings first. Tap a choice or say **“use customer one”** or **“खाता चुनें एक”**. Verify the updated details and confirm separately. Link alternate spellings when the same account is regularly spoken or transcribed in different ways.

**Can an older mistake be corrected?** Tap the customer’s name to see their current balance and transaction history. Choose **Correct entry** on the row. The correction keeps the original date and shows the previous details. If a bookkeeper needs just that account, the shop ledger can export its CSV without including other accounts.

**What if the same payment is entered twice?** A recent match on customer, transaction type, and amount triggers a second-entry warning. If the payment was separate, choose **Save another entry** or say **“confirm again”**. To undo by microphone, say **“undo”**, check the named entry, and say **“confirm undo”**. You can also confirm an undo in **Transaction history**.

**What if all the browser hears is “Sharma ji 100”?** If Sharma Ji is a saved customer, the app asks whether the ₹100 was a credit sale or a repayment. The answer opens a review, and the balance changes only after confirmation. A price quote without a recognized customer asks for the full transaction again.

**What if the shopkeeper is only asking whether someone paid?** The parser checks common Hindi and Telugu question forms even when the transcript omits punctuation. A question such as **“क्या शर्मा जी ने 100 रुपये दिए”** opens no repayment draft. A saved-balance question still returns the account balance.

**What if the shopkeeper abandons a follow-up?** Saying **“undo”** while the app is waiting, or tapping **Cancel question**, dismisses the unfinished transaction and preserves saved entries.

**What happens if the microphone is blocked or misses a name?** Type or dictate into the command box or use the manual form. If a spoken balance query names a customer the ledger cannot find, **Edit heard command** opens the transcript so you can correct the name. If a transaction omits the amount, the app asks how much for the named account and waits before saving. If it hears conflicting amounts or the follow-up names another customer, it asks for the full transaction again.

**What if I clear browser data or change devices?** Entries live in `localStorage` for the current site origin and browser profile. Refreshing preserves them. Clearing site data removes them. Download a backup before changing profiles or devices, and restore it into an empty ledger. The file contains customer and transaction data. There is no automatic sync. The browser’s speech service may process microphone audio separately from ledger storage. [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

## Rehearsal results

- **Automated tests** — `node --test` passed all 100 tests. Coverage includes one-command microphone saves, possible duplicates, overlapping saves, microphone-free undo, balance previews and saved advances, the Hindi-script demo, offline routing, and backup validation.
- **Automated transcript timing** — In a 390 px Chrome window, the simulated review and confirmation flow, balance query, reload, and undo took 88 ms in one run. It reached ₹200, retained it after refresh, and restored ₹300 after undo. This measures browser automation and excludes speech recognition and human response time.
- **Browser checks** — At 390 px, Chrome exercised native microphone denial, an interrupted repayment, correcting a simulated ₹1,000 mishearing to ₹100, reopening offline, and recording a typed repayment while offline. Resetting practice left the shop ledger unchanged. This was browser automation with sample transcripts.
- **Native offline audio check** — With Chrome's English (India) pack installed, a test harness supplied three synthesized English recordings to the browser's on-device recognizer. It passed the final transcripts through the same app handlers used by microphone input. The review appeared after 5.29 seconds for the ₹300 sale and 4.79 seconds for the ₹100 repayment. The balance query produced a final transcript after 4.21 seconds, and the app returned ₹200. ₹200 survived an offline reload and confirmed undo restored ₹300. A separate synthesized Hinglish query did not produce a final transcript. Voice Khata defaults to standard browser recognition and offers on-device recognition when a pack is available.
- **Native Hindi audio check** — Offline Chrome returned final transcripts for three synthesized Hindi recordings after 4.46, 2.85 and 2.77 seconds. The sale transcript substituted “समन” for “सामान.” The parser now recognizes that substitution inside the price clause without removing the same word from a customer's name. Confirming both drafts left one account with ₹200 due. Offline reload preserved it and confirmed undo restored ₹300. The test used recorded synthetic audio.
- **Hindi hands-free audio check** — In one offline Chrome run, synthesized Hindi audio supplied the sale, two confirmations, repayment, balance query, and stop. The browser recognized the balance question about 43 seconds after **Start hands-free**. The app returned ₹200 and stopped on the Hindi stop command. English replies used a local voice. The run used synthesized audio and automated timing.
- **Hindi correction and interruption audio check** — Offline Chrome recognized a synthesized ₹1,000 repayment. A balance query returned the saved ₹200 in 2.87 seconds and left the draft open. An unrelated typed price also left it open. Spoken correction changed the preview from an ₹800 advance to ₹100 due. Spoken discard left the saved balance at ₹200 after offline reload. The timing measures from the test's mic click to the final result and excludes narration.
- **Natural Hindi command check** — The previous build misread the synthesized phrases **“शर्मा जी ने सौ रुपये वापस किए”**, **“शर्मा जी के खाते में कितना बकाया है?”**, and **“आज का टोटल कितना है?”**. Offline Chrome on the revised build opened a ₹100 repayment for Sharma Ji, returned ₹200 due, and reported ₹300 credit and ₹100 received today. Both entries remained on one account after offline reload. The parser requires a clear payer for this repayment phrase and rejects it when the money was returned *to* the customer.
- **Timed fallback check** — In a separate 390 px Chrome run, a native permission denial opened the fallback controls in 69 ms. Clicking the three demo buttons invoked the ₹300 sale, ₹100 repayment, and ₹200 balance query in 83 ms. Correcting the ₹1,000 draft to ₹100 in the form, discarding it, and reloading took 117 ms in total from the first demo click. The saved balance stayed ₹200 and the shop ledger stayed empty. These are automation timings and exclude presenter actions and narration.
- **Mixed-script browser check** — Using sample transcripts in Chrome, a Roman-letter sale and a Hindi-script repayment triggered the unmatched-account warning. Choosing the existing customer in the review kept both transactions on one account. The balance was still ₹200 after an offline reload.
- **Balance preview check** — Using sample transcripts in Chrome, the ₹1,000 draft showed an ₹800 advance. Correcting the draft to ₹100 showed ₹100 due. Discarding left only the two confirmed transactions and ₹200 due.
- **Repeat and undo check** — Two views of the same Chrome practice ledger tried to save the same repayment. Only one save went through on the initial clicks. A normal voice confirmation left the second draft open. Deliberately saving it and then undoing through transaction history restored ₹200 due. This run used sample transcripts.
- **Spoken customer command check** — In Chrome, a Hindi-script repayment after a Roman-letter sale listed Sharma Ji as choice one. An invalid choice preserved the draft and saved ledger. The sample transcript **“खाता चुनें एक”** updated the review, and confirmation saved one account with ₹200 due.
- **Partial live rehearsal** — The presenter reported that the spoken sale and repayment worked. The first balance attempt looked for “Sharma Ji Baki.” The parser now recognizes that balance-query spelling, and a browser replay returned ₹200. Record the live retry and full stage timing separately. Shopkeeper feedback is still pending.

## Live validation

Use the presentation device, microphone, Chrome profile, and network. Before timing, allow microphone access and check that **Heard** appears after a short fictional command. Discard any preview and reset the practice ledger. Time one run with the single-tap microphone controls. If that works, reset and try hands-free separately. Use hands-free on stage only if it finishes within the same time targets. Reset practice again before the fallback run. Browser speech recognition may depend on network access. [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

| Check | Record during rehearsal |
| --- | --- |
| ₹300 sale and ₹100 repayment | What **Heard** displays, the name and amount proposed, and whether any correction was needed |
| ₹200 balance | Time when the balance is visible, whether both entries are under one customer, and whether you switched to fallback |
| Draft correction | Whether ₹1,000 changes to ₹100 and **Discard** leaves the saved balance at ₹200 |
| Refresh and undo | ₹200 after reload. After stopping the pitch timer, undo the repayment and verify ₹300 |
| Full pitch | Total elapsed time. Use the three-minute cap and record the step that overran if it does |

In the shopkeeper sessions, use fictional names and amounts. Record which tasks each person completed unaided, where they asked for help, every incorrect proposal, and whether they recovered from it before saving. Ask what they would change about the spoken review.
