# Voice Khata local Round 2 package

## Files

- **Voice Khata - Source.zip** contains the improvement-branch app, Docker files, tests, release/evaluation scripts and updated presentation documentation. It includes all source changes through `8603011` and the latest judge-facing notes in this packaging commit. All 23 files were read back and CRC-checked against the source bytes (unchanged blobs reused from the previously verified archive). The application and release suite passed 164 isolated JavaScript callbacks (89 parser, 67 simulated UI, 4 simulated offline, 2 release, 2 evaluation); 3 native Node 22 Web Crypto tests passed with exact matched blobs. The original 61 targeted development transcripts scored 61/61 correct outcomes versus 31/61 on main; strict matches are 60/61 versus 30/61. This is neither a held-out benchmark nor native end-to-end browser/Docker or live-audio validation. Run `node scripts/release.js --check` in a repository checkout, or `node --test` and `node scripts/evaluate.js` in the extracted source. The existing deck and video describe earlier builds.
- **Voice Khata - Pitch Deck.pdf** is the seven-page submission version. The text can be selected and searched.
- **Voice Khata - Idea Deck.pptx** is the editable version of the deck.
- **Voice Khata - Sample Walkthrough.mp4** is a 2 minute 45 second walkthrough. It uses actual offline Chrome captures, fictional transactions, synthesized Hindi commands, and English narration. The sale and repayment each save from one spoken command. The video also shows the ₹200 balance, daily totals, amount correction and discard, a refund and question that leave the ledger unchanged, and offline reload. It includes selectable English captions.
- **Voice Khata - English Captions.srt** contains the same English captions as a separate timed file. [YouTube caption upload instructions](https://support.google.com/youtube/answer/2734796)

## Verification

The detailed Chrome, Docker and microphone observations below refer to earlier builds unless explicitly stated otherwise. They have not all been repeated on the newly synchronized source archive. The pitch deck and video were not regenerated.

From an extracted copy of the source archive:

```powershell
node --test
py -3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

Open [the practice ledger](http://localhost:3000/?practice=1). A ₹300 credit sale and a ₹100 repayment leave ₹200 due. The practice ledger can be reset without changing shop entries.

From the extracted folder, run `docker compose config --quiet` and `docker compose up --build`. A checksum-verified standalone Compose v5.6.0 validated the current archive with implicit `.env` loading disabled. The resolved configuration builds the archived Dockerfile and maps host port 3000 to container port 80. Docker Engine 28.3.3 and Compose 2.36.2 previously built and started the earlier installable archive with the same Dockerfile and Compose configuration. The current Windows environment did not have a Docker Engine for a new build. [Docker Compose configuration check](https://docs.docker.com/compose/gettingstarted/)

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

The current build also puts **Undo last entry** on each new receipt. Chrome verified that the receipt named the ₹500 sale before removal. Two tabs then exercised newer saves both before opening Undo and after its review opened. In both cases the stale action left the ledger unchanged. The current deck and walkthrough show the receipt shortcut in offline Chrome. The walkthrough uses the current source archive and synthesized Hindi audio.

Offline Chrome recognized synthesized Hindi **“शर्मा जी के खाते में ₹500 उधर लिख दो”**. The earlier parser opened a draft under **शर्मा जी खाते**. The current app saved ₹500 directly to **शर्मा जी** and kept that balance after offline reload. Regression checks also cover Roman-letter phrasing and preserve **Khate** when it is a customer’s name.

Using synthesized English audio, offline Chrome recognized **“Add 500 rupees credit for Sharma”** and **“Record a repayment of 100 rupees for Sharma”**. Each command saved immediately. The balance became ₹400 and persisted after offline reload. The automated cases verify that an ambiguous amount, a reported instruction, an unnamed recipient, and an excessive repayment make no automatic changes.

Incoming-money wording such as **“I received ₹100 from Sharma ji”** and **“शर्मा जी से सौ रुपये मिले”** now records a repayment. In the synthesized Hindi test, offline Chrome transcribed the last word as **“माइल”**. The app accepted it with the explicit payer and rupee amount, saved the ₹100 repayment, and kept ₹400 due after offline reload. A phrase without the currency cue and an outgoing **“I gave Sharma ji ₹100”** make no automatic changes.

The ledger now refuses new writes and restores outside its exact paise range. Tests cover extreme decimal literals, a backup containing a fractional-paise amount, and individually valid amounts whose aggregate would exceed the limit. Chrome verified that a rejected save left the previous ledger byte-identical and that the existing ₹12.29 balance survived reload. Older stored entries can still be read and undone.

## Round 2 checklist

The signed-in dashboard allows one submission by **30 November 2026 at 11:59 p.m. IST**. It asks for publicly accessible GitHub code that starts through Docker Compose without secret keys, a public or unlisted YouTube video of at most three minutes, and a readable PDF pitch deck. A hosted live link is optional. It also asks for roughly 300 lines of original code written during the hackathon. The archive line count measures file size and does not establish when each line was written. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The signed-in dashboard confirmed the **30 November at 11:59 p.m. IST** deadline on 29 November. Its Round 2 FAQ requires a working prototype whose users give input by voice. The published requirements leave the exact save interaction to the prototype. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The code, deck and video are local. They have not been uploaded or submitted.

### Project description

Voice Khata is a voice-first udhaar ledger for kirana shopkeepers. A clear spoken sale or repayment saves in one command and shows the new balance. Ask for a balance or today’s totals. The app asks for review when it detects a possible duplicate, an overpayment, or uncertainty about the customer. Undo can remove a mistaken save. The demo follows a ₹300 sale and ₹100 repayment to a saved ₹200 balance, then reopens offline at the same balance. Data stays in the browser, and the prototype runs through Docker Compose without keys. Next, we’ll observe three shopkeepers trying the sale, repayment, and correction in their usual language.
