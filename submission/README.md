# Voice Khata local Round 2 package

## Before submitting

Round 2 closes **30 November 2026 at 11:59 p.m. IST**. The three required artifacts are prepared locally. Publication and submission are pending.

1. Publish the current source in a public GitHub repository. From a fresh clone on a machine with Docker Engine, run `docker compose up` and open the practice ledger at `http://localhost:3000/?practice=1`. The v94 archive passed configuration validation. Startup from the current archive still needs a Docker Engine check.
2. Upload the 2:45 walkthrough to YouTube with **Public** visibility. Verify that both the repository and video links open while signed out.
3. Attach the pitch PDF and submit the two links in HackOS. The optional deployed link can be left blank. Check for a submission receipt. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

## Independent prototype score

The local v94 app scored **96/100** on 30 November. The independent rubric gave 24/25 for usefulness, 29/30 for workflow correctness, 15/15 for recovery, 15/15 for demo and pitch, and 13/15 for evidence. The reviewer checked the exact app and tests in the local source ZIP. All 128 tests passed. Simulated microphone input verified the ₹300 sale, ₹100 repayment, ₹200 after reopening, and ₹300 after confirmed undo.

One phrase remains unsafe to confirm. “Sharma Ji was paid ₹100” can propose an incoming repayment even though Sharma Ji received the money. The timed presentation, shopkeeper pilot, and fresh Docker Engine startup are still unverified. This is an independent prototype score. The hackathon judges’ score is unknown.

This score applies to v94. The GitHub repository is private and must be public for Round 2. [GitHub repository](https://github.com/Sairangareddy2006/voice_khatha) · [Click-by-click demo](../PITCH.md#click-by-click-checklist)

## Files

- **Voice Khata - Source.zip** contains the v94 app, Docker files, tests, and project documentation. A fresh extraction passed 128 tests, including 81 parser tests, and Docker Compose configuration validation.
- **Voice Khata - Pitch Deck.pdf** is the seven-page submission version. The text can be selected and searched.
- **Voice Khata - Idea Deck.pptx** is the editable version of the deck.
- **Voice Khata - Sample Walkthrough.mp4** is a 2 minute 45 second walkthrough. It uses actual offline Chrome captures, fictional transactions, synthesized Hindi commands, and English narration. The sale and repayment each save from one spoken command. The video also shows the ₹200 balance, daily totals, amount correction and discard, a refund and question that leave the ledger unchanged, and offline reload. It includes selectable English captions.
- **Voice Khata - English Captions.srt** contains the same English captions as a separate timed file. [YouTube caption upload instructions](https://support.google.com/youtube/answer/2734796)

## Verification

The detailed Chrome, Docker and microphone observations below refer to earlier builds unless explicitly stated otherwise. The pitch deck reports the merged build’s test count. The walkthrough uses the earlier Chrome captures.

The v93 app at commit `225e2f5` passed the Sharma Ji rehearsal in offline Chrome using synthesized Hindi audio and the browser’s on-device recognizer. The ₹300 sale saved in 4.59 seconds and the ₹100 repayment in 2.86 seconds from the start of each recognition attempt. The balance question returned ₹200 in 2.94 seconds. Reload preserved the same ledger bytes while offline. Typed undo and explicit confirmation restored ₹300 due, and the shop ledger stayed empty.

In the latest physical microphone rehearsal, the presenter reported that the rest of the flow worked. The browser sometimes transcribed “Sharma ji” as “Sharma G” or another name, while it recognized Gagan, Varun, and Ram. The presenter will say “Sharma” during the live demo. The shorter commands were checked as transcripts in Roman and Devanagari scripts. A timed live run with those commands is still pending.

For v94, automated UI checks supplied competing browser transcripts for the same amount. Conflicting customer names left the ledger unchanged and made the command available for editing. “Sharma ji” and “Sharma” resolved to the same account and a clear sale still saved immediately. In a separate offline Chrome run with synthesized Hindi audio, the ₹300 sale and ₹100 repayment saved immediately, the ₹200 query returned in 2.73 seconds, reload kept ₹200, and confirmed undo restored ₹300.

From an extracted copy of the source archive:

```powershell
node --test
py -3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

Open [the practice ledger](http://localhost:3000/?practice=1). A ₹300 credit sale and a ₹100 repayment leave ₹200 due. The practice ledger can be reset without changing shop entries.

From the extracted folder, run `docker compose config --quiet` and `docker compose up`. A checksum-verified standalone Compose v5.6.0 validated the current archive with implicit `.env` loading disabled. The resolved configuration builds the archived Dockerfile and maps host port 3000 to container port 80. Docker Engine 28.3.3 and Compose 2.36.2 previously built and started the earlier installable archive with the same Dockerfile and Compose configuration. The current Windows environment did not have a Docker Engine for a new build. [Docker Compose configuration check](https://docs.docker.com/compose/gettingstarted/)

The public Docker registry resolved the configured `nginx:1.27-alpine` image for Linux amd64 and arm64 on 29 November. The registry check confirms image availability. [Official NGINX image](https://hub.docker.com/_/nginx)

The Windows Python static server started the app from a fresh extraction of the source archive. The isolated check used port 3100 so it could run alongside the rehearsal server. An HTTP check matched the HTML, parser, service worker, manifest, and both icons to the archived bytes. In a new 390 px Chrome session, the practice mode reached ₹200 due, reopened offline at the same balance, and restored ₹300 after undo. The shop ledger remained empty.

On the Docker-served page in Chrome at a mobile viewport size, sample transcripts recorded a ₹300 sale, corrected a ₹1,000 repayment draft to ₹100 before saving, and showed ₹200 due after an offline reload. Undo restored ₹300 due. The shop ledger stayed empty throughout the practice run.

A Chrome 158 check against the current archive denied microphone permission and received the native `not-allowed` event. The app opened the typed, manual, and practice controls. Typed commands using `Rs.300` and `100/-` left ₹200 due after refresh. Undo returned the balance to ₹300 and the shop ledger stayed empty. The same run verified that a negative amount written in words, an amount in accounting parentheses, and a second marked amount each prompted for clarification without opening a draft or changing the ledger. This check used typed commands. Live microphone recognition and presenter timings still need an in-person rehearsal. See [the presenter script](../PITCH.md) for the timed checkpoints and switch to fallback.

In two Chrome tabs, a ₹100 repayment initially showed ₹200 due after saving. The other tab then saved a ₹250 repayment. Confirming the original proposal opened a fresh review showing a ₹50 advance and left the ledger unchanged. An unrelated customer's transaction did not block the new confirmation. Confirming again saved one ₹100 repayment, the ₹50 advance persisted after refresh, and the shop ledger stayed empty.

A Chrome run with a controlled India Standard Time clock kept the app open across midnight. The daily figures moved from ₹300 credit and ₹100 received to zero without reloading or writing storage. The ₹200 receipt remained. Returning to the tab also refreshed a previously displayed daily summary and preserved a separate pending review.

A 390 px Chrome run replayed simulated microphone transcripts for undo after refreshing at ₹200 due. The prompt named Sharma Ji, the repayment and ₹100. A generic “confirm,” choosing **Keep entry**, and a no-speech error each preserved the ledger. The explicit “confirm undo” removed the repayment and restored ₹300 due. The typed command box required the same named review and restored ₹300 only after **Remove entry** was tapped.

The presenter script now sets a point to switch to sample buttons during each of the first three steps. Chrome automation verified the switch with zero, one, and two transactions already saved. All three paths kept exactly one ₹300 sale and one ₹100 repayment. The ₹1,000 draft could be corrected and discarded, and refresh preserved the ₹200 balance.

At a 390 px viewport, Chrome clicked the localized practice buttons in English, Hindi, and Telugu. Each run reached ₹200 due, discarded the ₹1,000 draft, and returned to ₹300 after undo. A separate run recorded the sample sale in English, switched to Hindi for repayment, and queried the same fictional Sharma account in Telugu. With two existing practice spellings and no exact match, the repayment opened a review without writing. The shop ledger stayed empty. This exercised the localized sample transcripts and app controls.

In a live practice run, the presenter reported that the spoken ₹300 sale and ₹100 repayment worked. The spoken balance question returned “No saved account found for Sharma Ji Baki.” A parser patch now treats `baki` as a balance cue in that Hinglish question. A browser replay with the transcript spelling showed ₹200 after refresh. A microphone retry and timed full run are still pending.

Chrome at a 390 px viewport simulated a different name error, “Sharma Jai.” **Edit heard command** opened the typed field, prefilled it with the transcript, and moved keyboard focus to it. The corrected query returned ₹200. The same action worked for an unrecognized command and remained available when the next listening attempt heard nothing. Saved entries stayed unchanged, and a late hands-free callback did not restart listening.

The same simulated “Sharma Jai” query offered **1. Sharma Ji** among the saved accounts. Tapping that choice and, in a separate run, delivering the simulated transcript “use customer one” both returned ₹200 without changing the ledger.

Chrome downloaded an actual JSON backup and restored it into an isolated, empty browser context. The preview showed two transactions and one linked name. Cancelling left storage empty. Confirming preserved a ₹199.95 balance, a Hindi spelling linked to Sharma Ji, and the previous ₹90.10 repayment in the correction history. A second restore into the now populated ledger was refused without changing its data.

The listening controls passed a separate Chrome permission-denial check. With a simulated stalled recognizer, **Stop listening** restored keyboard focus, ignored a late callback, and opened the fallback. A second simulated stall stopped automatically after 12 seconds. The fallback recorded the sample sale and repayment and showed ₹200 due.

In another Chrome run at a mobile viewport size, a Hindi-script repayment following a Roman-letter sale triggered the unmatched-account warning. Selecting the existing customer before saving preserved one account with ₹200 due after an offline reload. The run used sample transcripts.

Chrome used sample transcripts to check balance previews. A ₹1,000 draft against ₹200 due showed an ₹800 advance. Correcting it to ₹100 previewed ₹100 due. Discard left the saved balance at ₹200. A separate Docker-served run intentionally saved the ₹1,000 repayment and verified the ₹800 advance in the receipt, customer row, and balance query after refresh. Undo restored ₹200 due.

In the current Chrome run, two views tried to save the same repayment. The second proposal stayed open and required a deliberate second-entry confirmation. Using **Transaction history → Undo last entry** after an intentional second save restored ₹200 due. The test used sample transcripts.

Chrome also replayed selection of a saved customer by number using Hindi sample transcripts. An invalid choice kept the draft open. The valid choice updated the draft, and confirmation left one account with ₹200 due.

The balance table and transaction history kept long Roman-letter and Telugu names within the available width in Chrome at 320, 390, and 768 pixels.

Using the exact files served by that Docker build, Chrome verified that a price quote did not open a draft, a name and amount prompted for the missing transaction type, and the Hindi clarification opened a ₹100 repayment draft. Confirming left ₹200 due on one customer account. The check used sample transcripts.

Chrome verified that a follow-up with a different customer or a conflicting amount clears the pending transaction without opening a draft. A consistent follow-up opened a ₹100 repayment review and confirmation left ₹200 due. The check used sample transcripts.

Chrome verified that **Undo** and **Cancel question** can dismiss a pending follow-up while preserving the saved sale. After a separate ₹100 repayment was confirmed, ordinary Undo removed that repayment and restored ₹300 due. The check used sample transcripts.

Chrome selected English and confirmed the two sample transactions. When the local server stopped responding to app requests, the service worker reopened the practice ledger from its cache. English, ₹200 due, and the daily totals persisted.

Chrome downloaded both the transaction CSV and the JSON backup from a fictional shop ledger. The CSV parsed as four columns with intact Telugu and Hindi names, two-decimal amounts, and a literal label for a formula-like name. The export button remained hidden in practice mode.

At a 390-pixel viewport, Chrome showed both linked spellings in Sharma Ji's history and excluded an unrelated account from the view and the downloaded CSV. Chrome also verified that correcting an older entry in the filtered history recalculated the balance and left the unrelated account intact. A separate 1,500-entry fixture rendered 25 rows initially, showed 50 after **Show older transactions**, and exported all 1,500 entries through the full ledger CSV.

Chrome reported no installability errors for the installable build served under a subdirectory. It loaded both icon sizes, exercised the install button with a simulated browser prompt, and opened the start page from cache with the same ₹200 shop balance. An operating-system installation still needs a device check.

Chrome tested an earlier build with a server returning HTTP 503 for app files. The service worker reopened the cached app, preserved the practice ledger, and allowed a confirmed ₹100 repayment that left ₹200 due.

The current worker serves the installed page and parser together. In Chrome, a deployment test served new HTML while the parser returned HTTP 503. The previous worker loaded the new HTML against its cached parser. The new worker kept the installed pair, including after an attempted incomplete update. Once the full package was available, Chrome upgraded and reopened offline with the original ₹300 ledger byte-identical.

Chrome tested the shorter hands-free readback with simulated recognition and a native English (India) voice. One click started the session. Five commands recorded the ₹300 sale, recorded the ₹100 repayment, and returned ₹200 due. Chrome signaled completion after each reply and the app resumed listening. The five command-to-listening intervals were 9.7, 7.2, 9.2, 7.1 and 3.6 seconds, totaling 36.8 seconds in the muted browser run. The earlier prompts took 45.4 seconds in the same setup. These measurements cover browser readback and rearming only. The simulated stop command ended the session. A separate regression check verified that the 30-second watchdog opens the fallback controls when playback stalls and ignores late callbacks. A live rehearsal with the presentation microphone and speakers is pending.

The current app’s **On-device speech recognition** controls set up the English (India) pack in Chrome 158. After the test page went offline, the harness supplied three synthesized audio tracks and verified that the app requested local recognition. The sale and repayment drafts appeared after 5.01 and 4.17 seconds. The final balance transcript arrived after 4.38 seconds, and the app showed ₹200 after both drafts were confirmed. ₹200 survived an offline reload, confirmed undo restored ₹300, and the shop ledger stayed empty. After reload, the local preference stayed on. Switching to Telugu, whose pack was unavailable in that profile, opened the typed fallback without starting recognition. A separate synthesized Hinglish query did not produce a final transcript. Physical microphone timing is pending. [Chrome on-device speech recognition](https://developer.chrome.com/release-notes/139) · [Web Speech API](https://webaudio.github.io/web-speech-api/)

A separate Chrome run used simulated recognizers in three tabs to test the local preference. Enabling it stopped standard recognition in an already listening tab. A tab that missed the storage event blocked its next standard start by checking the stored setting. An open tab that had adopted local mode stayed local when another tab turned the setting off.

An additional Chrome check used a real browser-reported local English (India) voice and observed it finish reading “Sharma owes ₹300.” When the test exposed only a remote voice, the app stayed out of hands-free mode and kept the ₹200 receipt visible without calling speech synthesis. Restoring the local voice list cleared the warning without starting the microphone.

The public-source comparison names 559 repository records across the hackathon tracks. The 29 November refresh read 158,059 lines across 1,478 selected source, test, and configuration files from 18 additional repositories with event mentions. The inventory, exclusions, and source-linked comparisons are in [BENCHMARK.md](../BENCHMARK.md).

The Hindi (India) pack also completed an offline Chrome 158 run with three WAVs synthesized locally using Piper. The first technical run reproduced a name error when the recognizer substituted “समन” for “सामान.” After the parser change, the sale and repayment stayed on one account. The final transcripts arrived in 4.46, 2.85 and 2.77 seconds. The browser showed ₹200, kept it after an offline reload, and returned to ₹300 after confirmed undo. The synthesis tool, model, and WAVs were used only in the local test and are outside the source archive. [Piper voice model](https://huggingface.co/rhasspy/piper-voices/tree/main/hi/hi_IN/pratham/medium)

A subsequent offline Chrome run selected Hindi microphone recognition while keeping English controls. The native recognizer received the same Hindi fixtures, and an English local voice completed the ₹200 balance readback. The two language settings and the balance survived reload. Confirmed undo restored ₹300. This was a synthesized-audio check.

A hands-free run with that language split started with one click. Chrome recognized the sale, two spoken confirmations, the repayment, the balance question, and “माइक बंद करें” from synthesized Hindi audio. The final balance transcript arrived about 43 seconds after the click and the app showed ₹200 on one account. The stop arrived about 48 seconds after the click. Both English local readbacks used the Hindi confirmation cue. Handler tests also checked the exact Roman spellings for confirmation, duplicate confirmation, and undo.

The offline Chrome Hindi correction check opened a ₹1,000 repayment draft against ₹200 due, showing an ₹800 advance. Chrome produced “राशि बदलकर सो कर दो” and “इज छोड़ दो” from synthesized input. The final app showed the revised ₹100 repayment, then acknowledged discard. The saved ledger was byte-identical and ₹200 remained due after offline reload. Parser regressions cover malformed, negated, and incomplete correction amounts.

The previous archive's interruption check queried the saved balance before correcting the ₹1,000 draft. Chrome reported ₹200 due after 2.88 seconds and left the draft visible. Typing an unrelated price preserved it too. A second spoken balance query preserved an unapplied ₹75 form edit and kept Save disabled. A typed reply completed a missing-amount follow-up after an unnamed balance question. Discard and offline reload left the saved ledger byte-identical.

The natural Hindi checks used synthesized audio and Chrome's on-device recognition on the updated archive. Across two runs, a ₹100 repayment produced the correct proposal in 3.18–3.40 seconds. The question **“शर्मा जी के खाते में कितना बकाया है?”** returned ₹200 in about 3.26 seconds. **“आज का टोटल कितना है?”** reported ₹300 credit and ₹100 received in 2.77–2.83 seconds. Chrome also recognized a refund sentence with transcription errors. The app opened no draft and left the saved ledger byte-identical in both runs. These timings measure from mic activation to the final result.

At a 390-pixel viewport, a typed **Sarma** transcript put the older **Sharma Ji** account above four more recent accounts. Tapping the choice changed only the proposal. The separate save left ₹200 due. Another Chrome check upgraded the previous cached app, reloaded offline at ₹200, and restored ₹300 through undo. The current browser also returned a native `not-allowed` event in a separate denied-permission check. The typed, manual, and practice controls opened in 67 ms, and the typed fallback reached ₹200 after reload and ₹300 after undo.

A Chrome check fed Telugu transcripts to the microphone handler. The app saved a ₹300 sale with **“శర్మ గారికి ౩౦౦ రూపాయలు అప్పు రాయండి”**. It left storage unchanged for **“శర్మ గారికి ౧౦౦ రూపాయలు ఇచ్చారు”**, which marks Sharma as the recipient. **“శర్మ గారు ౧౦౦ రూపాయలు ఇచ్చారు”** then saved a ₹100 incoming repayment. **“శర్మ గారి ఖాతాలో ఎంత బాకీ ఉంది”** returned ₹200 for the same customer. This check simulates the transcript and does not measure live Telugu recognition. [Telugu recipient case](https://elevana.guru/karka/dictionary/pedda-bala-siksha/p01/t11/)

On the updated archive, a fresh 390-pixel Chrome session exercised the demo fallback before either sale or repayment was confirmed, after the sale, and after both entries. Each run ended with exactly two saved entries and ₹200 due. Offline reload preserved the balance, and undo restored ₹300.

For the current walkthrough, the on-device recognizer heard **“क्या शर्मा जी ने ₹100 दिये”** without a question mark. The previous parser gave that exact transcript a repayment intent. The revised app opened no draft and left the ledger byte-identical at ₹200. Automated regressions cover Hindi and Telugu questions and preserve read-only balances and totals.

The current app opens **Microphone language** and **On-device speech recognition** after a network error in a browser that provides on-device setup. The shopkeeper can enable the setting explicitly or continue with the typed and practice controls. A simulated network error in Chrome exercised that recovery, persisted ₹200 through offline reload, and restored ₹300 after undo. The rehearsal device still needs an on-device microphone retry.

The microphone handler test saved **“Sharma ji took ₹500”** immediately. The offline Chrome recording used synthesized Hindi input and saved a ₹300 sale and ₹100 repayment without a confirmation command. It returned ₹200 and preserved it after offline reload. Handler regressions cover duplicates, similar names, unmatched or excessive repayments, a payment question, and statements about a past or reported sale. These cases do not write automatically.

Each receipt offers **Undo last entry**. Chrome verified that the receipt named the ₹500 sale before removal. Two tabs then exercised newer saves both before opening Undo and after its review opened. In both cases the stale action left the ledger unchanged. The deck and walkthrough show the receipt shortcut.

Offline Chrome recognized synthesized Hindi **“शर्मा जी के खाते में ₹500 उधर लिख दो”**. The earlier parser opened a draft under **शर्मा जी खाते**. The current app saved ₹500 directly to **शर्मा जी** and kept that balance after offline reload. Regression checks also cover Roman-letter phrasing and preserve **Khate** when it is a customer’s name.

Using synthesized English audio, offline Chrome recognized **“Add 500 rupees credit for Sharma”** and **“Record a repayment of 100 rupees for Sharma”**. Each command saved immediately. The balance became ₹400 and persisted after offline reload. The automated cases verify that an ambiguous amount, a reported instruction, an unnamed recipient, and an excessive repayment make no automatic changes.

Incoming-money wording such as **“I received ₹100 from Sharma ji”** and **“शर्मा जी से सौ रुपये मिले”** now records a repayment. In the synthesized Hindi test, offline Chrome transcribed the last word as **“माइल”**. The app accepted it with the explicit payer and rupee amount, saved the ₹100 repayment, and kept ₹400 due after offline reload. A phrase without the currency cue and an outgoing **“I gave Sharma ji ₹100”** make no automatic changes.

The ledger now refuses new writes and restores outside its exact paise range. Tests cover extreme decimal literals, a backup containing a fractional-paise amount, and individually valid amounts whose aggregate would exceed the limit. Chrome verified that a rejected save left the previous ledger byte-identical and that the existing ₹12.29 balance survived reload. Older stored entries can still be read and undone.

In the current source archive, Chrome saved repayments of ₹0.50 and ₹12.50 on first input and showed ₹487 due on a ₹500 sale. A malformed “150 paise” command left local storage byte-identical, and reloading preserved the ₹487 balance. This check fed transcripts through the microphone handler. The parser suite also covers Hindi and Telugu paise wording.

Offline Chrome recognized the synthesized English command **“Sharma bought goods worth five hundred rupees on credit”** in 6.32 seconds and saved ₹500 to Sharma. The spoken ₹100 repayment saved in 5.85 seconds, and ₹400 survived offline reload. The automated checks verify that purchase questions, reported speech, and a cash-purchase phrase do not save automatically.

In separate offline Chrome runs with synthesized English, **“Sharma returned 100 rupees to me”** saved a ₹100 repayment in 5.14 seconds. **“I returned 100 rupees to Sharma”** was recognized in 5.31 seconds and left local storage byte-identical. The resulting balances of ₹400 and ₹500 survived offline reload in their respective runs.

Offline Chrome recognized the synthesized question **“How much did I collect today?”** in 3.74 seconds and displayed ₹500 in credit sales and ₹100 received. The query left local storage byte-identical, and Sharma’s ₹400 balance survived offline reload. Automated checks also cover the equivalent spoken wording **“आज कितना जमा हुआ?”** and its Roman-letter form.

The synthesized question **“How much did Sharma pay today?”** returned Sharma’s ₹500 in credit sales and ₹100 received in 4.39 seconds in offline Chrome. The shop-wide figure included Anita’s ₹250 sale. The query left the ledger byte-identical. Regressions cover local midnight, linked spellings, and selecting the intended customer after a misheard name.

Offline Chrome recognized the synthesized English **“I received 100 rupees in cash from Sharma”** and saved the repayment in 5.71 seconds. The balance went from ₹500 to ₹400 and survived offline reload. Handler tests also cover an explicit UPI repayment, an outgoing cash phrase, and an ambiguous pair of amounts.

With a deliberately unreadable shop ledger, Chrome downloaded `voice-khata-recovery.txt` with the original text, including a Hindi customer name. The download did not change the stored data, and the recovery option survived reload. Practice mode kept the shop’s recovery file inaccessible through its controls.

In a two-tab Chrome check, an entry from the second tab was queued ahead of an approved clear. The app refused the stale clear, kept both entries after reload, and cleared only after a fresh confirmation. The harness approved the dialog programmatically and used Chrome’s actual ledger lock to control the order.

An earlier walkthrough run on v57 produced final transcripts for the ₹300 sale, ₹100 repayment, and balance query in 4.58, 3.24, and 3.30 seconds. The ₹200 balance persisted after offline reload. The recognition timings are from synthesized Hindi audio.

An independent local audit scored v57 **96/100** on its provisional rubric. It reproduced an incorrect customer name on Hindi phrases such as **“शर्मा जी ने ₹100 दे दिए”**. The current source archive handles those phrases and the honorific credit-sale form **“उधार ले लिए”**. In separate offline Chrome runs with synthesized Hindi, the credit sale saved in 3.57 seconds, and the repaid amount saved in 2.81 seconds after a ₹300 test credit was entered manually. Chrome wrote **“डे दिये”** in the repayment transcript. The final ₹200 stayed on one account after offline reload. The independent score applies to v57.

The later cross-track review found 72 additional public GitHub records. Its automated pass scanned 738,246 lines across 3,816 selected files. The resulting app change makes **Edit heard command** available when a spoken or sample command contains conflicting amounts. In Chrome, the simulated ₹100 repayment interrupted by a ₹40 price quote preserved the original ledger, restored keyboard focus to the full transcript, and saved only after the corrected proposal was reviewed. The ₹200 balance survived reload. [Benchmark evidence](../BENCHMARK.md)

Chrome also tested removing a single older repayment from transaction history. The native confirmation named the selected entry. Cancelling preserved all entries. After a second tab corrected the amount, the stale removal left storage unchanged. Reopening the entry and confirming removal preserved the older sale and the other customer's later sale after reload.

The current build recognizes adjacent numeric alternatives such as **“100 and 40”** as conflicting amounts and offers the transcript editor. Offline Chrome also recognized the synthesized Hindi interruption **“शर्मा जी ने ₹100 दिये दूध 40 का है”** in 4.46 seconds. The app held the write, restored the complete transcript to the editor, and saved the corrected ₹100 repayment only after review. The resulting ₹200 balance survived offline reload. This exercised browser recognition with synthesized speech.

The independent audit scored v61 **97/100** on the same provisional rubric. It verified the previously broken Hindi repayment wording, the two-amount recovery flow, and targeted older-entry removal. Validation gaps remain for a timed physical-microphone rehearsal and feedback from shopkeepers. This score is local and applies to v61.

The v62 follow-up tested four balance-query variants after refresh in Chrome with simulated microphone transcripts. **“Sharma ji ka baki batao”**, **“Sharma ji ka baaki boliye”**, the original balance question, and the **kitni baki** form each returned ₹200 for Sharma Ji without writing to the ledger.

In a fresh v62 offline Chrome session, synthesized Hindi supplied the original ₹300 credit sale, ₹100 repayment, and **“शर्मा जी का कितना बाकी है?”**. Both writes saved on the first command. Final transcripts arrived in 4.36, 2.77, and 2.71 seconds. An offline refresh preserved ₹200. The Undo prompt identified Sharma Ji’s ₹100 repayment, and confirming it restored ₹300 with only the sale in practice history. The shop ledger remained empty.

Offline Chrome recognized the synthesized **“रमेश भाई ने ₹300 उधर लिए”** in 3.75 seconds and saved it immediately to रमेश भाई. When the next command omitted **भाई**, the app suggested the existing account and waited for review. Selecting it and saving the ₹50 sale left one account with ₹350 due after offline reload. Saved account keys and backup formats did not change.

Chrome fed Roman-letter Telugu transcripts through the microphone handler. **“Ramesh gariki 300 rupayalu appu rayandi”** and **“Ramesh garu 100 rupayalu iccharu”** saved on first input to the same account. An outgoing payment with **gariki** and a payment question with **icchara** left the ledger byte-identical. The balance question returned ₹200 after reload. The parser tests also cover native-script **చెల్లించారు**. These checks verify transcript handling. Live Telugu recognition is still unverified. [Telugu recipient case](https://elevana.guru/karka/dictionary/pedda-bala-siksha/p01/t11/)

Chrome verified direct restore over unreadable data using a real backup file selection. An invalid backup and a cancelled restore both preserved the original bytes. Confirming the validated backup restored ₹200 and cleared the recovery warning. The balance survived reload. A regression also checks that a write in another tab during confirmation prevents replacement.

In Chrome, the previous build saved **“Sharma paid 100 rupees for the items”** as a repayment when given that exact transcript. The current build recognized the synthesized phrase in offline Chrome in 5.12 seconds and left the ledger byte-identical. The follow-up **“Sharma paid 100 rupees”** saved immediately in 4.36 seconds, and the ₹200 balance survived offline reload.

On the following build, offline Chrome recognized synthesized **“Sharma paid 100 rupees only”** in 6.14 seconds and **“Sharma repaid 50 by UPI”** in 6.83 seconds. Both saved immediately to the same account and left ₹150 due after offline reload. Regressions preserve a customer named **Ravi Only** and reject **“paid only ₹100 for the items”** as a repayment.

Chrome also tested decimal words fed through its microphone handler. **“Zero point five rupees”** and **“twelve point five rupees”** saved ₹0.50 and ₹12.50, leaving ₹487 due on the original ₹500 sale. A spoken decimal with fractional paise left storage unchanged. In the separate synthesized-audio check, the offline recognizer returned **“Sharma paid 0.5 rupees”** in 5.55 seconds. It saved ₹0.50, and ₹299.50 persisted after offline reload.

The display now uses both paise digits for fractional amounts. Chrome confirmed that a simulated ₹0.50 repayment appeared as ₹0.50 on its receipt, in history, and in the daily totals. The balance showed ₹499.50 on the receipt and account row and returned the same amount after reload. The saved ledger remained byte-identical across the reload.

Offline Chrome recognized the synthesized **“How much did Sharma pay yesterday?”** in 4.97 seconds. It returned Sharma’s ₹100 repayment for the previous local day. Separate checks returned ₹25 for today, ₹140 received shop-wide yesterday, and ₹175 still owed by Sharma. The app asked for a day when the payment question omitted one. Selecting a suggested customer preserved the requested day. Every query and reload left the saved ledger byte-identical.

A controlled Chrome clock crossed midnight in India Standard Time between an account query and the click on the suggested customer. The app kept the original 27 November report, showed the date explicitly, and returned ₹100 received. A new question used the new local day. Both flows left storage byte-identical. This check used a simulated transcript.

For a saved-entry correction, offline Chrome kept English controls and showed the Hindi microphone cue. The synthesized Hindi instruction set the older sale’s correction amount to ₹100 in 2.94 seconds. Storage changed only after **Save correction**. The original date, previous ₹1,000 amount, and subsequent ₹25 repayment remained visible in history, and the ₹75 balance survived offline reload.

The follow-up check also saved the pending correction by voice. Chrome recognized the synthesized save phrase as **“सुधार सेवा करें”** in 2.54 seconds. The app accepted that exact variant while the historical editor was open and saved through the normal correction form. A generic confirmation, a negated save, and a repeated save after the editor closed made no changes in automated tests.

In the current v73 archive, a single **Start hands-free** click began an offline Chrome run with synthesized Hindi. The credit sale and repayment final transcripts arrived at 4.71 and 14.32 seconds. The balance query returned ₹200 at 23.01 seconds, and **“माइक बंद करें”** stopped recognition at 27.98 seconds. Both entries saved immediately to one account. Three English readbacks completed using a local voice, the mic stayed stopped, and ₹200 survived offline reload. These timings measure the automated rehearsal from the first click. A timed run with the presenter’s physical microphone is still pending.

The v74 build preserves correction history when the selected entry already has the proposed details. Chrome used simulated microphone transcripts to correct a ₹300 credit sale to ₹250, then reopened and saved the same details. The second save left storage byte-identical, and the original ₹300 remained visible in history after reload.

An independent audit scored v74 **96/100** on the local rubric. It verified the original three-command sequence, ₹200 after reload, ₹300 after undo, and stale correction protection. It independently reproduced a gap with **“I collected 100 rupees from Sharma ji”**. In v75, offline Chrome recognized the synthesized **“I collected 100 rupees from Sharma”** in 4.61 seconds and saved the repayment immediately. Adding **“for the items”** left the ledger byte-identical. The score applies to v74. Timed physical-microphone and shopkeeper validation remain pending.

The same audit found that **“Sharma took 300 rupees in goods”** added “In Goods” to the account name. Offline Chrome recognized the synthesized command in 4.74 seconds and saved ₹300 directly to Sharma in v76. The balance survived offline reload. Automated checks cover cash wording and transaction questions that make no automatic changes.

The v77 build also covers the audit’s remaining mixed-language wording gap. Chrome fed **“Sharma ji ka 100 rupees received”** through the microphone handler and saved ₹100 immediately against the existing ₹300 sale. Removing the currency cue, turning the phrase into a question, or naming items left the ledger untouched. An offline reload and balance query returned ₹200. The test used simulated transcripts.

The afternoon benchmark found 101 additional public GitHub records across all tracks and scanned 799,961 lines in 5,376 selected files. The v78 follow-up added a shop-wide outstanding balance. Offline Chrome recognized the synthesized command **“total outstanding”** in 4.13 seconds and reported ₹200 due and ₹50.25 in customer advances. The shop’s daily figures stayed separate. The query and offline reload left the ledger byte-identical. [Benchmark and source links](../BENCHMARK.md)

The current walkthrough uses offline Chrome captures from v78. It shows ₹200 outstanding on the dashboard alongside ₹300 credit given and ₹100 received today. The successful synthesized Hindi capture returned the sale, repayment, and balance transcripts in 4.59, 3.45, and 3.31 seconds. A prior capture attempt ended without a final repayment transcript. The finished MP4 runs 2:44.58, and all 39 embedded captions match the separate file. The timed physical-microphone rehearsal is still pending.

The v79 source also answers **“Who owes the most?”**. Offline Chrome recognized the synthesized English question in 3.93 seconds and named Sharma and Ravi, each owing ₹200. Priya’s ₹500 advance did not enter the result. The same answer worked after an offline reload and both queries left the stored ledger byte-identical.

The v80 source shows **Reload app** when a newer service worker takes control. In Chrome, a real update arrived while a ₹100 repayment draft was open. Cancelling the reload kept the draft. A second click waited while the save was queued behind a browser lock. After the save completed, the explicit reload loaded the updated app offline and preserved ₹200 due. The first install did not prompt for a reload.

The v81 follow-up covers text entered before **Run command**. Chrome triggered a real update while a partial repayment command was still in the text field. Cancelling the reload preserved the text. Completing the command, reviewing it, and reloading offline kept ₹200 due.

The v82 Chrome check made the fictional shop ledger unreadable from another tab. The open page hid its previous receipt, balances, totals, and history while leaving the recovery download available. The recovery step preserved the raw bytes. When valid storage returned, the page displayed the restored ₹300 balance.

In the v83 Chrome check, undoing a ₹100 repayment in a second tab restored Sharma Ji’s balance to ₹300. The original tab cleared the old repayment receipt and showed the updated balance. A fresh extraction of the v83 source archive passed 101 automated tests and Docker Compose configuration validation.

The v84 Chrome check also covers receipts from historical corrections. After a ₹300 sale was corrected to ₹350 with a ₹100 repayment on record, the correction receipt showed ₹250 due. Deleting the corrected sale from another tab hid that receipt and showed the remaining ₹100 advance. The v83 undo check also passed against v84.

The v85 Chrome check covers damaged browser storage with fractional paise or amounts that exceed the ledger’s exact arithmetic range. Voice Khata hid unreliable balances and totals, refused new writes, and downloaded both original records byte for byte. The ₹200 balance reappeared when valid storage returned.

The v86 Chrome check fed transcripts into the microphone result handler. “Sharma ji almost paid ₹100,” “Sharma ji nearly took ₹300,” and “Sharma ji ne 100 rupaye nhi diye” left the draft closed and storage unchanged. The next clear ₹100 repayment saved once and showed ₹200 due. All 70 parser tests passed.

The v87 Chrome check fed a ₹100 repayment “via UPI” and a ₹50 repayment “in cash” into the microphone result handler. Both saved immediately to the existing Sharma Ji account, leaving ₹150 due from the original ₹300 sale. Repeating the recent ₹100 repayment opened review. The ledger records each as a repayment and stores its amount.

The v88 Chrome check fed Hindi and mixed Hindi-English UPI repayment transcripts into the microphone result handler. “शर्मा जी ने एक सौ रुपये यूपीआई से दे दिए” and “शर्मा जी ne UPI se fifty rupaye diye” saved to one account and left ₹150 due from a ₹300 sale. Asking whether Sharma Ji had paid via UPI left the ledger unchanged.

The v89 rehearsal used synthesized Hindi audio with Chrome’s on-device recognizer. Across attempts, it transcribed the ₹100 repayment as both “दिये” and “लिए”. A longer audio fixture produced no final transcript. “दिये” saved immediately. When Chrome returned “लिए” after 3.88 seconds, the app retained Sharma Ji and ₹100 and asked for the transaction type. Typing “भुगतान” opened review and saving once left ₹200 due. The balance query returned in 2.89 seconds. Offline reload preserved ₹200, then undo restored ₹300.

The v90 automated UI check simulates on-device recognition returning partial text and ending. Voice Khata showed the latest phrase and offered **Edit heard command**, kept existing typed text until that button was chosen, and ignored a late result. Completing the phrase opened review without changing the ledger. Saving the reviewed ₹50 repayment left ₹250 due. This check exercised the app’s event handlers with simulated browser events.

The v91 automated UI check also covers a no-speech error and the 12-second listening timeout after partial text arrives. Both leave the ledger unchanged and offer the same edit action. A timer from an earlier attempt cannot stop a newer one.

The v92 simulated microphone check blocked “Sharma Ji paid ₹100 to Priya by UPI” and “Sharma Ji repaid ₹100 to another shop” without opening a draft or changing storage. “Sharma Ji paid ₹100 via UPI to the shop” saved once to the existing account.

## Round 2 checklist

Round 2 allows one submission. The video limit is three minutes. The deck should be text-readable. The dashboard asks for roughly 300 lines of original code written during the hackathon. The archive line count measures file size. The dates the code was written have not been verified. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The signed-in dashboard confirmed the **30 November at 11:59 p.m. IST** deadline on 29 November. Its Round 2 FAQ requires a working prototype whose users give input by voice. The published requirements leave the exact save interaction to the prototype. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The code, deck and video are local. They have not been uploaded or submitted.

### Project description

Voice Khata is a voice-first udhaar ledger for kirana shopkeepers. A clear spoken sale or repayment saves in one command and shows the new balance. Ask for a balance or today’s totals. The app asks for review when it detects a possible duplicate, an overpayment, or uncertainty about the customer. Undo can remove a mistaken save. The demo follows a ₹300 sale and ₹100 repayment to a saved ₹200 balance, then reopens offline at the same balance. Data stays in the browser, and the prototype runs through Docker Compose without keys. Next, we’ll observe three shopkeepers trying the sale, repayment, and correction in their usual language.
