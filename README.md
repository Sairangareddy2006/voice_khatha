# Voice Khata

Voice-first udhaar (credit) ledger for kirana shopkeepers. Speak in Telugu, Hindi, English or a mix of these languages.

## Verify and reproduce the source release

With Node 22 or later, run `node --test` from the repository root. To verify that the submission ZIP matches the exact current source, run `node scripts/release.js --check`. To create or refresh the ZIP after code changes, run `node scripts/release.js --build`. The script uses only Node built-ins, packages a fixed list of source files, checks static UI/manifest integration, and produces deterministic ZIP bytes. An extracted source-only folder can rebuild its own archive with the same command. It does not run GitHub Actions or deploy anything.

## Run locally

Run these commands from the project directory with Docker running.

```sh
docker compose config --quiet
docker compose up --build
```

If Docker is unavailable, run Python's static server from the project directory. Both methods use port 3000, so stop the first server before starting the other.

On Windows:

```powershell
py -3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

On macOS or Linux:

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory app
```

Open the [practice ledger](http://localhost:3000/?practice=1) to try the demo with fictional entries. Open the [shop ledger](http://localhost:3000/) for your own entries. Use the same address and browser profile to see previously saved data. Voice input requires a compatible browser, localhost or HTTPS, and microphone permission. The demo buttons work without a microphone.

The top selector sets the app language and spoken replies. Open **Microphone language** to use a different language for recognition, such as Hindi with English controls. The review shows which phrase to say in the microphone language. **Use app language** restores the default. On-device setup uses the selected microphone language.

If the recognizer supplies a confidence score below 0.65, Voice Khata stops hands-free, keeps the current draft or undo review intact, and opens an editable transcript. No entry, correction or confirmation is applied from that result. Missing confidence metadata does not block speech; the threshold is a conservative heuristic, not a measured speech accuracy rate.

If a voice attempt stalls, tap **Stop listening** to open the typed and manual controls. Voice attempts also stop after 12 seconds. A stopped attempt cannot add an entry or replace an open proposal.

## Example commands

- Credit — “Sharma ji ne 300 ka saman liya, udhaar likh do”
- Repayment — “Sharma ji ne 100 rupaye diye”
- Credit to an account — “शर्मा जी के खाते में पाँच सौ रुपये उधार लिख दो”
- English credit and repayment — “Add ₹500 credit for Sharma ji” and “Record a repayment of ₹100 for Sharma ji”
- Incoming repayment — “I received ₹100 from Sharma ji” or “शर्मा जी से सौ रुपये मिले”
- Telugu credit — “రమేష్ కి 500 రూపాయలు అప్పు రాయి”
- Telugu repayment — “శర్మ గారు వంద రూపాయలు ఇచ్చారు” or “రమేష్ గారు 500 రూపాయలు చెల్లించారు”
- Hindi spoken amount — “रमेश ने पैंतालीस रुपये चुकाए”
- Balance — “Sharma ji ka kitna baaki hai?”
- Today's totals — “aaj ka total”
- Indian spoken amounts — “Ravi paid paune do sau in cash” (₹175), “Ravi paid saadhe teen sau” (₹350), or “रवि ने सवा सौ रुपये दिए” (₹125). Unscaled ambiguous fractions are rejected rather than guessed. Recognized trailing payment-method words do not become part of the customer name; this does not store the payment method.
- Full repayment — “Settle balance for Ravi”, “रवि का पूरा बकाया जमा करें”, or “రవి పూర్తి బాకీ చెల్లింపు నమోదు చేయండి”. The saved due amount is shown for confirmation; zero balances and advances never produce repayments. If another tab changes the account balance before confirmation, the settlement is cancelled and must be requested again.
- All customer balances — “total outstanding”, “सबका कितना बाकी है?” or “అందరి బాకీ ఎంత?”

All-customer dues and advances are shown separately above today's totals. A customer's advance never offsets a different customer's debt. The query is read-only, including during an open transaction review.

Today's totals follow the device's local date and update at midnight or when you return to the ledger. Customer balances and saved history carry over.
- Undo the latest entry — “undo”

A clear microphone command such as **“Sharma ji took ₹500”** saves immediately and shows a receipt. A possible duplicate, a close spelling or a longer unsaved name on a new credit sale, an unmatched repayment name, or a repayment greater than the balance opens a review. When asked for missing details, speak the answer and check the resulting proposal. Use **Edit proposal** or say **“change amount to 100”** to correct a draft. Tap **Save entry** or say the displayed confirmation phrase to save a reviewed draft. To drop the draft, tap **Discard** or say **“discard draft”**, **“इसे छोड़ दो”**, or **“వదిలేయండి”**.

While a proposal is open, you can ask for a customer's saved balance or today's totals and then return to the same proposal. An unrelated price or an ambiguous command leaves the proposal open. If the app was waiting for an amount, you can answer the amount question after checking a saved balance.

If you say only an existing customer’s name and an amount, Voice Khata asks whether it was a credit sale or a repayment. Say **“credit sale”** or **“repayment”** to open the review.

If a follow-up names a different customer or changes a known amount, say the complete transaction again. The app clears the earlier question so it cannot mix the two entries.

While the app is waiting for an answer, say **“undo”** or choose **Cancel question** to abandon the unfinished transaction. Saved entries stay in place. Use **Transaction history → Undo last entry** to remove a saved entry deliberately.

The review shows the balance the proposed entry would leave. If the repayment is larger than the amount due, the preview, saved receipt, customer row, and balance query show the excess as an advance. A draft affects the ledger only after confirmation.

If another tab changes the customer’s balance while a proposal is open, confirmation opens a fresh review before any entry is saved.

If a repayment transcript uses a name that does not match a saved account, the review shows up to three choices. A close spelling such as **Sarma** for **Sharma** appears before unrelated recent accounts. Tap a choice or say **“use customer one”**. Check the revised proposal and save it separately. Link alternate spellings under **Link another spelling** to make future transactions and balance queries use the same account.

A spoken or typed proposal that matches a saved entry from the last minute shows a warning. For a separate transaction, choose **Save another entry** or say **“confirm again”**. To undo a saved entry without the microphone, open **Transaction history → Undo last entry** and check the customer, type, and amount in the confirmation.

Tap **Undo last entry** on a new receipt, or say or type **“undo”** to review the entry to remove. Use **“confirm undo”** or tap **Remove entry** to remove it. Tap **Keep entry** to cancel. If another tab has since changed the latest entry, the receipt’s Undo leaves the ledger unchanged.

After a saved sale or repayment, the confirmation shows the customer, entry type, amount, and resulting balance. If browser voice input is unavailable, open **Type or dictate a command** to use the same parser and review. The command box accepts text from device dictation, including Wispr Flow where it is installed. **Enter a transaction** also works with explicit fields.

Typed and dictated amounts can use formats such as `Rs.300`, `INR 300`, `₹300/-`, and Hindi or Telugu digits. Check the amount in the review before saving.

The voice parser refuses explicit non-INR units, paise-only speech, unsupported numeric notation, ambiguous outgoing payment directions and common non-today date phrases. Use the manual amount field for an exact decimal rupee amount such as ₹0.50; historical dates are not supported. A 500-case regression matrix exercises these refusal paths.

An open transaction review survives a second spoken or typed transaction: confirm, discard, or explicitly edit the original before starting another. If browser storage refuses a reviewed save, the original review remains available for retry without silently dropping the transaction.

Find customers using the search field, including their linked spellings. Search never changes overall totals or ledger data. Open a customer's history and choose Prepare customer statement for a private, localized preview with total credit, repayments, due or advance, and only that customer's transactions. Copy it yourself or download a plain-text statement; nothing is sent automatically. The preview is cleared when the ledger changes.

Similar account suggestions consider one-character spelling mistakes, adjacent transposed letters, short given names shared with longer names, and linked spellings. New sales with a strong ambiguous match always require review; the app does not automatically merge accounts.

Under Voice transaction safety, enable Confirm every spoken transaction to require approval even for clear microphone commands. The setting persists for the browser profile, is shared across tabs, and affects microphone transactions, not deliberate manual form submissions. Quick mode remains available with the existing automatic-review safeguards.

Payment phrasing such as “Ravi paid only ₹100 with UPI today” is interpreted without putting payment-method or amount-emphasis words into the name. Explicit tax, discount and unsupported date qualifiers are refused rather than guessed. A deterministic 2,000-entry stress test compares paise balances and aggregate dues/advances with an independent BigInt reference.

The Change history panel preserves saves, undo operations, every correction and alias link/unlink. Version 3 backups include a replayable journal; older version 1/2 backups and legacy storage become a starting snapshot on migration. The app rejects a ledger that does not match journal replay. This detects inconsistent records, not deliberate rewriting of both ledger and journal. Clear/reset deliberately deletes the history too; export a backup before clearing or upgrading. Older builds cannot read version 3 data, so do not downgrade a browser profile after migration. Journal size grows with the number of changes; storage limits still apply.

If stored data cannot be verified, the recovery panel offers a raw-data download and a preview of journal-based reconstruction. Recovery is explicitly confirmed, refuses a changed ledger, and only works when the journal itself replays successfully. It does not prove which conflicting values were correct. Save the original first. Backup imports over 8 MiB are refused. Clear and recovery use an exact snapshot comparison under the browser's ledger lock where available; without Web Locks, the comparison is best effort, not atomic across tabs.

Where a recognition engine provides multiple transcripts, Voice Khata requests up to three and compares their parsed financial meaning, including action, customer and amount. Plausible conflicting hypotheses stop the voice loop and offer an editable choice; choosing a transcript does not execute it. Equivalent hypotheses may use the normal fast path. Confidence filtering is a conservative heuristic, not a calibrated accuracy guarantee; engines that return only one hypothesis keep the existing behavior.

Unreadable storage hides balance, receipt, and history displays until validated data returns; a previous read is never presented as a current balance. Journal validation checks intermediate financial totals as well as the final snapshot. Conflicting spoken customer-selection commands are also compared before execution.

Customer accounts can be filtered by dues, advances or settlement, sorted by balance or name, and shown 30 at a time. Search and filtering do not change the overall ledger totals. App updates wait for older tabs to close instead of taking over an active session; the interface announces a waiting update. If the installed page/parser cache is partially missing, requests fail rather than mixing code versions. This is tested with simulated worker APIs, not a native browser lifecycle.

Period reports support yesterday, the last seven calendar days (including today), and month to date, via a localized selector or explicit voice queries such as “weekly total”, “इस महीने का कुल हिसाब”, and “గత ఏడు రోజుల మొత్తం”. Reports count active transactions and sum exact paise, use the device's local calendar boundaries, and do not change the ledger or discard an open draft. They reflect corrected records, not the pre-correction audit history.

Prepare a private payment reminder from an exact saved customer account: “prepare payment reminder for Ravi”, “रवि को भुगतान की याद दिलाएँ”, or “రవి కి చెల్లింపు గుర్తు చేయండి”. The recipient language is independent of the interface language. Drafts never send a message or upload a customer name; only the shopkeeper can copy/download and share. The app refuses reminders for zero dues and advances, invalidates previews on ledger changes, and rejects recognized unit-bearing product quantities rather than guessing rupees. Itemized inventory billing is not supported; give the final INR total instead.

Previous-month reports cover the full previous local calendar month, not the last 30 days. Unsupported historical ranges are refused rather than silently showing today. Customer statement lines show chronological running balances, including advances; if the statement changes before download, the changed preview must be reviewed and the download button pressed again.

Optional password-protected backups use Web Crypto AES-256-GCM, a fresh 16-byte salt and 12-byte nonce for each export, and PBKDF2-HMAC-SHA-256 with 600,000 iterations. The [OWASP work-factor guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) informed the KDF choice; encryption uses the [browser Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API). No passphrase is stored or sent, and password fields are cleared after submission. Only backup files are encrypted; live localStorage, raw recovery exports and ordinary JSON backups remain plaintext. Use a long unique passphrase and keep it safely: a lost passphrase cannot be recovered. Restore verifies ciphertext, then validates and replays the ledger, and requires an empty shop ledger and confirmation. Encrypted exports accept up to 8 MiB plaintext; encrypted file input is bounded to 12 MiB. Requires Web Crypto on localhost/HTTPS; normal backups remain available. Practice mode cannot export real backup files.

Telugu speech recognition may join numbers and scale words (for example, “రెండువందల యాభై” = ₹250). The parser expands known joined hundreds, thousands and lakh forms; it does not split arbitrary names. Explicit daily account questions, such as “how much did Ravi pay today?” and “రవి ఈరోజు ఎంత చెల్లించాడు”, report that customer's repayments rather than their outstanding balance. Statements like “Ravi owes ₹250” are not new transactions; ambiguous returns are refused.

Run `node scripts/evaluate.js` for a reproducible 61-command synthetic transcript development benchmark, or pass a path to another compatible `khata-core.js` as an argument for comparison. It measures normalized intent/customer/amount matches and explicit refusal of unsafe cases (including multiple-amount refusal), not microphone accuracy or independent generalization. The original corpus includes previously discovered failures and is not held out. Explicit English “Ravi bought ₹250 on credit” and Tenglish “Ravi garu entha baki” are supported; the former uses review rather than a new automatic-save path.

Returning to the app rechecks storage even if a cross-tab event was missed. Stale transaction previews are hidden until the updated account is reviewed; unreadable data also removes previous balance messages. Persisted account-key normalization stays backward-compatible: Telugu query-only honorific cleanup does not rewrite existing stored identities.

The voice parser rejects unsupported arithmetic expressions, shorthand like 100k, and ambiguous contexts such as future dates, repeated amounts, or refunds instead of creating guessed accounts. Explicit advance payments and polite English endings retain the actual account name.

A credit-aging estimate allocates repayments to oldest credit first and groups remaining amounts into 0–7, 8–30, 31–90, 91+ days and future/unknown dates. It reconciles to total positive account balances, handles aliases and advances, and supports sorting by oldest unpaid credit. Ask “credit aging report” or use the dashboard. The estimate is not an invoice allocation, a payment deadline, or a claim of delinquency; it never modifies the ledger.

Backup capacity is displayed in UTF-8 bytes against the 8 MiB plaintext import limit, not as a claim about browser quota. Compact JSON exports match the stored v3 representation. Growing a ledger beyond the restore limit is refused; pre-existing oversized ledgers remain readable and can export original data and CSV, but oversized originals cannot be restored directly. Practice mode cannot export ordinary backup files.

Quiet counter mode stops spoken replies and hands-free listening while preserving screen feedback and tap-to-speak commands. It synchronizes through the browser's shared preference when available; it does not make microphone recognition offline or encrypt the ledger. In shop mode the app can report browser persistent-storage status and request protection only on a deliberate button press. The browser may deny the request; persistent storage does not prevent deliberate site-data deletion or replace regular backups.

An incomplete spoken transaction is bound to the account selected when the amount question was asked. If a linked name changes across tabs, the follow-up is refused. Amount corrections require an open reviewed entry and cannot silently change a settlement into a partial repayment. Hiding the page stops one-shot and hands-free recognition and cancels spoken replies.

Period reports also show opening and closing receivables and customer advances separately, plus exact net receivables movement. Current corrected entries and current alias links define these reconstructed positions; they are not historical audit snapshots. Repayments are not a measure of total shop revenue.

Correction and undo confirmations require the same serialized ledger snapshot that was reviewed. Even an identical-looking replacement recorded after undo invalidates an old confirmation. Reopen the transaction after any intervening ledger change. Full settlement drafts cannot be edited into partial payments; discard the draft and enter a separate repayment instead. Opening customer history refreshes storage first.

Period reports also contain a collapsible daily breakdown (including days with no transactions) and a downloadable aggregate CSV in shop mode. Local calendar dates are used rather than fixed 24-hour intervals. CSV contains only dates, credit totals, repayment totals and transaction counts, never customer names. It is not a total-revenue report.

Voice and pasted transcripts are limited to one instruction (2,048 UTF-16 code units). Multi-line and semicolon-separated text, bidirectional override controls, and certain ambiguous customer fragments following amounts are refused; ordinary decimal/grouped amounts and Indic joiners are retained. Enter transactions one at a time.

Amounts are tracked to the paise. Saves and backup restores that would exceed the ledger’s exact range or include fractions of a paise are refused before storage changes.

Choose **Start hands-free** on a compatible browser to record a sale, record a repayment, or ask for the balance without tapping the mic between commands. A clear transaction saves and reads back the new balance. The app listens again after each reply. Say **“stop hands-free”**, tap **Stop hands-free**, or leave the tab to end the session. A listening timeout, browser audio error, or reply that fails to finish within 30 seconds also ends the session and opens the fallback controls.

If the browser blocks the microphone, cannot capture audio, hears no speech, or cannot connect to recognition, the app explains the issue and opens typed and manual entry. Demo buttons are available in the practice ledger.

In a browser with local speech support, open **On-device speech recognition**, select **Recognize microphone audio on this device**, and choose **Set up speech pack** if prompted. Setup can require internet access. Pack support depends on the browser and language. If the selected pack is unavailable, use typed or manual entry or explicitly turn off on-device recognition. Enabling the setting stops standard listening in other open Voice Khata tabs on the same origin and profile. Turn it off explicitly in any open tab where you want standard recognition again. On-device mode also uses local voices for replies. If a local reply voice is missing, read the reply on screen and use the microphone one command at a time.

If a balance query names a customer the ledger cannot find, tap a suggested customer or say **“use customer one”** after tapping the mic. This only reads the selected balance. You can also tap **Edit heard command** after a missed balance query or an unrecognized command, correct the transcript, and choose **Run command**.

Open **Practice ledger** at `?practice=1` to try samples on a separate ledger. After installation on HTTPS or localhost, the page and parser are cached together. The app uses that pair until a complete update installs. Typed and manual entry work in the cached app. Browser microphone recognition may still need internet.

The sample buttons show and run their example phrases in the selected language. When a single fictional Sharma account already exists, switching languages can continue the same sample journey. Customer spellings in the shop ledger still require deliberate linking.

The browser remembers the selected language across refreshes, including when moving between your practice and shop ledgers.

On Chrome or another browser that offers app installation, open the shop ledger on localhost or HTTPS and choose **Install Voice Khata** when it appears. You can also use your browser’s install menu. The launcher opens the shop ledger at the same site origin, with the same browser storage and offline fallback. [Chrome installation guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/pwa/install-web-app)

Use **Link another spelling** to put two spellings or scripts on the same account. Confirm the customer before linking. **Unlink** restores separate balances without deleting entries.

Open **Transaction history** to check saved entries and choose **Correct entry** beside an older mistake. A correction keeps the original date and shows the previous details. Under **Ledger data**, download a JSON backup or restore one into an empty ledger. Review the transaction and linked-name counts in the restore prompt before confirming. The file includes customer names, links and transactions. Keep it somewhere you control. Both stored ledgers and imported backups are validated for exact paise, customer identity consistency, correction details, timestamps and total precision. Invalid stored data is retained unchanged rather than silently repaired or overwritten.

Tap a name in **Customer balances** to see that account’s current balance and transactions, including entries under linked spellings. In the shop ledger, **Download this account’s CSV** exports only those transactions. Choose **Show all transactions** to return to the full history and undo the latest saved entry.

The history opens with the latest 25 entries. Select **Show older transactions** to see earlier entries and correct them in place.

In the shop ledger, **Ledger data → Download transaction CSV** exports the UTC timestamp, customer account, transaction type, and amount for each entry. Use the CSV for bookkeeping and the JSON backup for restoring Voice Khata.

The [presenter script and judge Q&A](PITCH.md) include the three-minute demo, expected screens, and rehearsals. The [public-source benchmark](BENCHMARK.md) records the hackathon search and the code inspected.

## How it works

`app/index.html` handles the interface, browser speech recognition and synthesis, and the ledger in localStorage. `app/khata-core.js` parses transcripts and calculates balances and daily totals. Docker serves the `app/` directory through Nginx. The app needs no package installation, paid API, API key or `.env` file.

## Tests

```sh
node --test
```

## Limits

The browser recognises speech using the selected language and may send audio to its speech service. Mixed-language recognition depends on the browser's transcript. Check the receipt and use Undo if it misheard the customer or amount. Ledger entries stay in the current browser profile and site origin. Clearing site data removes them. Voice Khata has no automatic sync or backup.
