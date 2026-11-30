# India Runs on Voice public source benchmark

## 30 November final public-source refresh

Paginated GitHub searches and a follow-up through the GitHub connector surfaced **385 public records absent from the earlier review** across all tracks. **357** referred to the event in repository metadata or a README. Automated inspection read **3,502,286 lines** in **21,637 selected source, test, and configuration files** across **377** of those records. The scan skipped binaries, lockfiles, dependency directories, and files beyond the size cap. Eight records yielded no selected source in this pass. Search results show public activity. The public organizer site gives no submission roster to verify which repositories entered Round 2. [Organizer site](https://hackos.scaler.com/wispr/)

| Source comparison | What we took from it |
| --- | --- |
| BolKhata requests three browser recognition alternatives and renders a customer selector during review. [Browser speech](https://github.com/trupti328/bolkhata/blob/main/public/voice.js#L21) · [Customer review](https://github.com/trupti328/bolkhata/blob/main/public/app.js#L410) | Voice Khata v94 independently uses up to three results to catch different customer names when the transaction type and amount agree. It preserves the ledger and opens editable fallback. |
| MandiVoice tests whether duplicate approvals can commit twice. [Safety test](https://github.com/mahesh-mettireddy/mandivoice/blob/main/backend/tests/test_safety.py#L31) | Voice Khata retains its duplicate review and cross-tab write tests. The new name-conflict checks assert that neither competing name creates an entry. |
| Aarika requires confirmation before saving a handoff. [Handoff component](https://github.com/Keerthivasan-7/Aarika/blob/main/apps/web/src/components/Handoff.tsx#L95) | Voice Khata keeps quick saves for clear commands and asks for intervention when transcript alternatives disagree on the account. |

The simulated microphone test covered “Sharma G” versus “Sharma Ji,” and checked that “Sharma” and “Sharma Ji” remain the same normalized account. An offline Chrome run with synthesized Hindi verified immediate sale and repayment, ₹200 after reload, and ₹300 after undo. The display of competing alternatives was verified with simulated event data.

## 29 November afternoon refresh across all tracks

Six paginated GitHub Repository Search queries returned 292 distinct public records for pushes on or after 29 November UTC. Of those, **101** were absent from the earlier benchmark. **89** referred to the event in repository metadata or a README. GitHub results establish public repository activity. The organizer does not provide a public roster that verifies submissions. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

An automated pass read **799,961 lines** across **5,376 selected UTF-8 source, test, and configuration files** in **99** repositories. A Git tree pass covered selected source from three repositories whose full archives exceeded the download cap. Two records contained no selected files. The scan skipped binaries, lockfiles, environment files, dependency folders, and oversized files. It ran no third-party code.

| Public implementation | What its source shows | Voice Khata result |
| --- | --- | --- |
| BolDukaan | The shop snapshot sums positive customer balances and includes a list of customers. [Snapshot code](https://github.com/abhinavshrivastava950/boldukaan/blob/main/backend/app/engine.py#L158) | The dashboard and the voice command **total outstanding** report total due and customer advances separately from local ledger data. |
| VoiceLedger | The query engine computes outstanding credit per customer and sorts the summaries by amount owed. [Customer summaries](https://github.com/Dev-tech11/VoiceLedger/blob/main/backend/app/query_engine.py#L244) | Voice Khata keeps individual account balances and groups linked spellings before reporting the shop total in integer paise. |
| KadaiOS | Its commerce totals query has a separate aggregate for credit-sale line items. [Commerce totals query](https://github.com/Mvignesh10/KadaiOS/blob/main/backend/app/commerce.py#L145) | Voice Khata shows outstanding debt alongside today's credit and payments. Advances on one customer's account do not reduce the debt owed by other customers. |

Offline Chrome verified the new command with synthesized English. The example ledger reported **₹200 due** and **₹50.25 in advances**, while today's totals showed **₹300 given** and **₹150.25 received**. The query left storage byte-identical and the summary survived offline reload.

| Repository | Event mentioned | Selected files | Lines read |
| --- | --- | ---: | ---: |
| [Aakash074/jaagte-raho](https://github.com/Aakash074/jaagte-raho) | Yes | 26 | 4,401 |
| [AarthiHonguthi/parchi-clinic](https://github.com/AarthiHonguthi/parchi-clinic) | Yes | 47 | 534 |
| [aarushithakur16/DUKAAN-SAATHI](https://github.com/aarushithakur16/DUKAAN-SAATHI) | Yes | 52 | 5,924 |
| [AayushBITSDES/Udyam-Saathi](https://github.com/AayushBITSDES/Udyam-Saathi) | Yes | 22 | 7,305 |
| [abhinavshrivastava950/boldukaan](https://github.com/abhinavshrivastava950/boldukaan) | Yes | 23 | 6,311 |
| [AbhishekParita/Awaaz-Finance-](https://github.com/AbhishekParita/Awaaz-Finance-) | Yes | 24 | 3,759 |
| [Abishek-Suresh/voice-shopper](https://github.com/Abishek-Suresh/voice-shopper) | Yes | 10 | 1,630 |
| [adi-online/workora](https://github.com/adi-online/workora) | Yes | 35 | 3,680 |
| [AdiCodes032/skillscalar](https://github.com/AdiCodes032/skillscalar) | Unconfirmed | 0 | 0 |
| [AI-Innovation-India/Saywhere_Hackthon](https://github.com/AI-Innovation-India/Saywhere_Hackthon) | Yes | 50 | 36,600 |
| [Akash1070/Archana-AI](https://github.com/Akash1070/Archana-AI) | Yes | 39 | 7,683 |
| [AMAANALI70/Bayaan](https://github.com/AMAANALI70/Bayaan) | Yes | 73 | 6,897 |
| [amankumarjha006/DawaiSaathi](https://github.com/amankumarjha006/DawaiSaathi) | Yes | 44 | 7,099 |
| [amansinghlingwal/PakkaBol](https://github.com/amansinghlingwal/PakkaBol) | Yes | 33 | 7,006 |
| [anbuchan/kuralconnect](https://github.com/anbuchan/kuralconnect) | Yes | 18 | 6,421 |
| [AnimeshJhawar/DawaDaar](https://github.com/AnimeshJhawar/DawaDaar) | Yes | 342 | 11,865 |
| [anki0476/Alfred](https://github.com/anki0476/Alfred) | Yes | 128 | 12,169 |
| [AnshulMohanty/Munshi](https://github.com/AnshulMohanty/Munshi) | Yes | 50 | 5,916 |
| [aravindh-bloop/Vispr_flow](https://github.com/aravindh-bloop/Vispr_flow) | Yes | 110 | 9,464 |
| [Aryan-2902/BolSetu](https://github.com/Aryan-2902/BolSetu) | Yes | 57 | 1,870 |
| [AshishShilvant/wispr-build](https://github.com/AshishShilvant/wispr-build) | Yes | 8 | 496 |
| [ashmitamanikandan-sys/Urai](https://github.com/ashmitamanikandan-sys/Urai) | Yes | 6 | 5,117 |
| [AtharvK-28/Haq](https://github.com/AtharvK-28/Haq) | Yes | 223 | 26,664 |
| [avrojitduttaj/BhashaBahi](https://github.com/avrojitduttaj/BhashaBahi) | Yes | 49 | 4,998 |
| [balaji-sivasakthi/awesome-mac-apps](https://github.com/balaji-sivasakthi/awesome-mac-apps) | Unconfirmed | 9 | 13,630 |
| [CALL-ME-TATA/ScalerXWisprflow](https://github.com/CALL-ME-TATA/ScalerXWisprflow) | Yes | 30 | 4,664 |
| [chakradhar09/dawakhoj](https://github.com/chakradhar09/dawakhoj) | Yes | 20 | 1,536 |
| [chethangowda-web/Munim-Voice-first-business-assistant](https://github.com/chethangowda-web/Munim-Voice-first-business-assistant) | Yes | 43 | 5,761 |
| [Collaboration95/wspr-hk](https://github.com/Collaboration95/wspr-hk) | Yes | 87 | 16,266 |
| [dhruv-ns/Mandi-khata](https://github.com/dhruv-ns/Mandi-khata) | Yes | 49 | 12,349 |
| [ematty246/WorkOS-AI](https://github.com/ematty246/WorkOS-AI) | Unconfirmed | 109 | 48,687 |
| [emilmaria27-gif/Saathi](https://github.com/emilmaria27-gif/Saathi) | Yes | 21 | 1,923 |
| [exoticx26-del/Bolo-Khata](https://github.com/exoticx26-del/Bolo-Khata) | Yes | 3 | 106 |
| [flaneur1116/dawai-saathi](https://github.com/flaneur1116/dawai-saathi) | Yes | 20 | 3,056 |
| [flynnrider0506-cmyk/Vaidya-Vani](https://github.com/flynnrider0506-cmyk/Vaidya-Vani) | Yes | 6 | 1,366 |
| [gokul-2008/ArivuKadai-AI](https://github.com/gokul-2008/ArivuKadai-AI) | Yes | 59 | 7,657 |
| [harshitaukv/sayback](https://github.com/harshitaukv/sayback) | Yes | 55 | 7,872 |
| [ihtesham-chowdhury/Flow](https://github.com/ihtesham-chowdhury/Flow) | Unconfirmed | 101 | 18,409 |
| [ishaanchowdhury1/KarDo](https://github.com/ishaanchowdhury1/KarDo) | Yes | 6 | 931 |
| [jai00271/hath-free-desk](https://github.com/jai00271/hath-free-desk) | Yes | 23 | 44,756 |
| [janani1503/pixel-perfect-replay-17662](https://github.com/janani1503/pixel-perfect-replay-17662) | Yes | 77 | 6,795 |
| [jaswanth422/bolo-dukaan](https://github.com/jaswanth422/bolo-dukaan) | Unconfirmed | 7 | 102 |
| [jayeshpal139-hub/KiranaVoice-AI](https://github.com/jayeshpal139-hub/KiranaVoice-AI) | Yes | 1 | 14 |
| [jonnarajkumarreddy/invitezz-voice](https://github.com/jonnarajkumarreddy/invitezz-voice) | Yes | 8 | 679 |
| [KavuriGreeshma2326/mirchi-mitra](https://github.com/KavuriGreeshma2326/mirchi-mitra) | Yes | 29 | 1,460 |
| [Keth14/Vachan](https://github.com/Keth14/Vachan) | Yes | 66 | 12,649 |
| [Khayumshaik/ducktrace](https://github.com/Khayumshaik/ducktrace) | Yes | 18 | 5,318 |
| [kirtisharma-sudo/echolearn-ai](https://github.com/kirtisharma-sudo/echolearn-ai) | Yes | 49 | 6,577 |
| [libraaitek-codehub/heli-saaku](https://github.com/libraaitek-codehub/heli-saaku) | Unconfirmed | 78 | 11,151 |
| [MaanasEgamamidi/Controlify](https://github.com/MaanasEgamamidi/Controlify) | Unconfirmed | 10 | 3,190 |
| [madhavmadupu/bolke-hisab](https://github.com/madhavmadupu/bolke-hisab) | Yes | 19 | 1,984 |
| [Madhuri-4596/unanimous](https://github.com/Madhuri-4596/unanimous) | Yes | 11 | 329 |
| [manishchandraraturi/dawaisaathi](https://github.com/manishchandraraturi/dawaisaathi) | Yes | 43 | 9,833 |
| [manusree-07/CivicFix](https://github.com/manusree-07/CivicFix) | Unconfirmed | 90 | 7,414 |
| [mohdkhatab/bolosikho](https://github.com/mohdkhatab/bolosikho) | Yes | 6 | 742 |
| [Mukulyadav2004/Bol-Form](https://github.com/Mukulyadav2004/Bol-Form) | Yes | 61 | 8,680 |
| [muneeb0404-oss/sunwai](https://github.com/muneeb0404-oss/sunwai) | Yes | 4 | 908 |
| [muskankakwani06/bolo-scalerxflowhackathon](https://github.com/muskankakwani06/bolo-scalerxflowhackathon) | Yes | 45 | 3,320 |
| [nbcareer1-tech/oli-source-of-illumination](https://github.com/nbcareer1-tech/oli-source-of-illumination) | Unconfirmed | 29 | 2,235 |
| [Nikhil-kus/retlex-scaler-hackathon-2026](https://github.com/Nikhil-kus/retlex-scaler-hackathon-2026) | Yes | 169 | 27,082 |
| [NITISH-027/mozhi](https://github.com/NITISH-027/mozhi) | Yes | 9 | 1,435 |
| [pavithragc31/MITRAVANI](https://github.com/pavithragc31/MITRAVANI) | Yes | 7 | 2,265 |
| [prabhavkumargarg-arch/aushadhivaani](https://github.com/prabhavkumargarg-arch/aushadhivaani) | Yes | 2 | 934 |
| [Pranjal-mahajan113/voicesync-ai](https://github.com/Pranjal-mahajan113/voicesync-ai) | Yes | 29 | 1,393 |
| [pratikbhadane24/bol-pao](https://github.com/pratikbhadane24/bol-pao) | Yes | 137 | 5,865 |
| [Pratyaksha462/vyapar-voice](https://github.com/Pratyaksha462/vyapar-voice) | Yes | 10 | 1,422 |
| [Punith-Angajala-tech/kaarya](https://github.com/Punith-Angajala-tech/kaarya) | Yes | 229 | 13,221 |
| [raghuramuppu/voice-omni](https://github.com/raghuramuppu/voice-omni) | Yes | 44 | 2,791 |
| [Rahulkalagadda/Arogya-Setu---WIsprFlowxScaler](https://github.com/Rahulkalagadda/Arogya-Setu---WIsprFlowxScaler) | Yes | 179 | 43,081 |
| [Rey004/CivitasLens](https://github.com/Rey004/CivitasLens) | Yes | 51 | 11,543 |
| [rizrai-ui/padhaiguru](https://github.com/rizrai-ui/padhaiguru) | Yes | 12 | 719 |
| [rohith-1205/BharatByte](https://github.com/rohith-1205/BharatByte) | Yes | 84 | 9,389 |
| [rohitp97/bolo-ticket](https://github.com/rohitp97/bolo-ticket) | Yes | 16 | 1,563 |
| [saibalaji511/ashavani](https://github.com/saibalaji511/ashavani) | Yes | 14 | 6,055 |
| [saibhargava2552008/MargaFlow-Verecel](https://github.com/saibhargava2552008/MargaFlow-Verecel) | Yes | 29 | 8,723 |
| [saivenukiran/saivenukiran](https://github.com/saivenukiran/saivenukiran) | Yes | 0 | 0 |
| [sakshi-db/shiftLog](https://github.com/sakshi-db/shiftLog) | Yes | 22 | 1,565 |
| [saltbo/awesome-stars](https://github.com/saltbo/awesome-stars) | Unconfirmed | 1 | 33 |
| [Sambhavj789/nilamibol](https://github.com/Sambhavj789/nilamibol) | Yes | 17 | 1,690 |
| [samyak1hub/HaqBol](https://github.com/samyak1hub/HaqBol) | Yes | 6 | 559 |
| [samyuktha2004/buildforbharat](https://github.com/samyuktha2004/buildforbharat) | Yes | 25 | 2,251 |
| [sandip89600/Haajari-Ai-Voice](https://github.com/sandip89600/Haajari-Ai-Voice) | Unconfirmed | 83 | 14,556 |
| [shakthipriyadarshini/zubaan](https://github.com/shakthipriyadarshini/zubaan) | Yes | 8 | 648 |
| [ShanmukSaiPeketi/clin-vox](https://github.com/ShanmukSaiPeketi/clin-vox) | Yes | 13 | 2,552 |
| [sheshank346/sunwai](https://github.com/sheshank346/sunwai) | Yes | 19 | 1,263 |
| [shindesneha123/sahayak-voice](https://github.com/shindesneha123/sahayak-voice) | Yes | 3 | 546 |
| [siddhrth1122-stack/Abhyas](https://github.com/siddhrth1122-stack/Abhyas) | Yes | 127 | 13,300 |
| [SOURABHMISHRA5221/gloss-voice](https://github.com/SOURABHMISHRA5221/gloss-voice) | Yes | 97 | 12,132 |
| [sunidhi-chouhan/business-saathi](https://github.com/sunidhi-chouhan/business-saathi) | Yes | 216 | 44,051 |
| [Sunny-H-12-NIAT/evolve](https://github.com/Sunny-H-12-NIAT/evolve) | Yes | 64 | 5,076 |
| [SyedYousufFaizan/zubaan](https://github.com/SyedYousufFaizan/zubaan) | Yes | 21 | 3,973 |
| [Tushar-7035/Nivaran-voice](https://github.com/Tushar-7035/Nivaran-voice) | Yes | 6 | 619 |
| [umarmohd64/hissa-voice-companion](https://github.com/umarmohd64/hissa-voice-companion) | Yes | 10 | 1,962 |
| [Vaibhavpai/Dhanarad](https://github.com/Vaibhavpai/Dhanarad) | Yes | 39 | 4,127 |
| [vedant-achh/daymark](https://github.com/vedant-achh/daymark) | Yes | 464 | 40,447 |
| [vikassrathi/Nitisarathi](https://github.com/vikassrathi/Nitisarathi) | Yes | 122 | 22,268 |
| [vinayakahosamani787-stack/Campus-Saarthi](https://github.com/vinayakahosamani787-stack/Campus-Saarthi) | Yes | 6 | 1,951 |
| [vineelsreshta/clin-vox](https://github.com/vineelsreshta/clin-vox) | Yes | 13 | 2,552 |
| [yashchugh1/voice-fit](https://github.com/yashchugh1/voice-fit) | Yes | 153 | 20,004 |
| [yogeesh2007-bit/voicebridge-ai](https://github.com/yogeesh2007-bit/voicebridge-ai) | Unconfirmed | 18 | 1,301 |
| [YRSevra/vanikirana](https://github.com/YRSevra/vanikirana) | Yes | 41 | 6,896 |

## 29 November follow-up across all tracks

Six GitHub Repository Search queries used the event name, organizer names, Round 2 language or event topic. The search used pushes on or after 28 November, with no theme filter. It paginated all six queries after retrying an initial rate-limit response. Compared with the existing benchmark, it surfaced **72** additional public repository records. **60** mentioned the event in the repository name, description or README. The organizer dashboard does not provide a public roster that verifies submission status. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The automated pass read **738,246 lines** across **3,816 selected UTF-8 source, test and configuration files** in **68** repositories. A separate Git tree pass recovered 28 selected files from an archive that exceeded the download limit. Four candidates had no selected files. The pass skipped binaries, lockfiles, environment files and files larger than 900,000 bytes. No third-party code ran.

- **GallaVoice** presents an interruption and a staged transaction for review. Voice Khata now preserves the complete transcript when a second price interrupts a repayment. Its existing editor lets the shopkeeper correct the phrase and review the resulting amount and balance before a write. [GallaVoice staging screen](https://github.com/U-Gaurav187/GullaVoice/blob/master/src/components/StagingCard.jsx)
- **BolKhata** applies a confirmation gate using amount and model confidence. Voice Khata covers deterministic ambiguity such as two amounts without a model, key, or new backend. [BolKhata confirmation gate](https://github.com/reachmegyan3/bolkhata/blob/main/backend/app/engine.py#L242)
- **Bazaar Maths** has automated coverage for its hold-to-talk workflow. The Voice Khata interruption regression exercises the microphone callback, transcript recovery and ledger write separately. The 390 px Chrome check used simulated transcripts and also verified keyboard focus and persistence after reload. [Bazaar Maths interaction tests](https://github.com/subwaycookiecrunch/bazaar-maths/blob/main/tests/hold_to_talk.test.mjs)

| Repository | Event mentioned | Selected files | Lines read |
| --- | --- | ---: | ---: |
| [24CS008Mishri/Mehmaan](https://github.com/24CS008Mishri/Mehmaan) | Yes | 20 | 2,143 |
| [abhipsit733/janvaani](https://github.com/abhipsit733/janvaani) | Yes | 22 | 4,528 |
| [Aditigoyal2496/sunwai](https://github.com/Aditigoyal2496/sunwai) | Yes | 13 | 2,013 |
| [AdityaTeltia/paisa-aaya](https://github.com/AdityaTeltia/paisa-aaya) | Yes | 18 | 1,983 |
| [afzalAscend/ScalerXwispr](https://github.com/afzalAscend/ScalerXwispr) | Yes | 9 | 1,541 |
| [Ak759-wq/udhaar-vaani](https://github.com/Ak759-wq/udhaar-vaani) | Yes | 60 | 4,677 |
| [akshay-data-ai/vyapaarvoice-ai](https://github.com/akshay-data-ai/vyapaarvoice-ai) | Yes | 25 | 14,531 |
| [ankita-mondal28/dinkatha](https://github.com/ankita-mondal28/dinkatha) | Yes | 25 | 1,764 |
| [ankitxraj001/DUKAAN-BOL](https://github.com/ankitxraj001/DUKAAN-BOL) | Yes | 11 | 2,616 |
| [BhanuDhakad88/gyaansetu](https://github.com/BhanuDhakad88/gyaansetu) | Yes | 4 | 1,612 |
| [Brindha-m/MadeIt_Voice_Wispr](https://github.com/Brindha-m/MadeIt_Voice_Wispr) | Yes | 60 | 24,268 |
| [charlesnchr/bento](https://github.com/charlesnchr/bento) | Unconfirmed | 884 | 234,428 |
| [CodingwithMohit/BolKhata](https://github.com/CodingwithMohit/BolKhata) | Yes | 40 | 3,893 |
| [Coyenn/awesome-roblox-ts](https://github.com/Coyenn/awesome-roblox-ts) | Unconfirmed | 1 | 32 |
| [Dev-tech11/VoiceLedger](https://github.com/Dev-tech11/VoiceLedger) | Yes | 61 | 11,470 |
| [freakun0025/Swarlekhak](https://github.com/freakun0025/Swarlekhak) | Unconfirmed | 44 | 4,581 |
| [GauravSRC/Bima-Bolo](https://github.com/GauravSRC/Bima-Bolo) | Yes | 29 | 7,772 |
| [Gokzz-glitch/chakra-voice-hud](https://github.com/Gokzz-glitch/chakra-voice-hud) | Yes | 19 | 737 |
| [haapuchu/fluencymirror](https://github.com/haapuchu/fluencymirror) | Yes | 28 | 8,247 |
| [haripalakat87/swara](https://github.com/haripalakat87/swara) | Yes | 14 | 1,076 |
| [harish03334/kural-kavasam](https://github.com/harish03334/kural-kavasam) | Yes | 23 | 3,482 |
| [Harshithr-ui/noteai](https://github.com/Harshithr-ui/noteai) | Yes | 72 | 9,915 |
| [heatblast0421/voice-fit](https://github.com/heatblast0421/voice-fit) | Yes | 137 | 17,505 |
| [hemanth-ashok/asha-bol](https://github.com/hemanth-ashok/asha-bol) | Yes | 0 | 0 |
| [imran786asus/bharat-voice-sahayak](https://github.com/imran786asus/bharat-voice-sahayak) | Yes | 4 | 688 |
| [ipshitabhardwaj/swayam](https://github.com/ipshitabhardwaj/swayam) | Unconfirmed | 67 | 5,496 |
| [jdecool/stars-feed](https://github.com/jdecool/stars-feed) | Unconfirmed | 1 | 22 |
| [jeetendrareddy/zehreense-bacho](https://github.com/jeetendrareddy/zehreense-bacho) | Unconfirmed | 42 | 5,680 |
| [Josh3005sumanth/voice-gram-sabha](https://github.com/Josh3005sumanth/voice-gram-sabha) | Yes | 27 | 4,655 |
| [Kiran-bioinfo/SwasthVaani](https://github.com/Kiran-bioinfo/SwasthVaani) | Yes | 44 | 8,178 |
| [KIREETI001/wapas](https://github.com/KIREETI001/wapas) | Yes | 57 | 6,717 |
| [landedjobs/visa-sponsorship-tech-jobs](https://github.com/landedjobs/visa-sponsorship-tech-jobs) | Unconfirmed | 1 | 5,167 |
| [Madhav064/asha-saathi](https://github.com/Madhav064/asha-saathi) | Yes | 51 | 5,898 |
| [manasa-bommisetti/worker-setu](https://github.com/manasa-bommisetti/worker-setu) | Yes | 7 | 455 |
| [ManveerAnand/asha-didi](https://github.com/ManveerAnand/asha-didi) | Yes | 37 | 4,556 |
| [mitulkheni/pehle-bolo](https://github.com/mitulkheni/pehle-bolo) | Yes | 20 | 3,794 |
| [Mvignesh10/KadaiOS](https://github.com/Mvignesh10/KadaiOS) | Yes | 103 | 11,360 |
| [Nandu1207/After-the-Status](https://github.com/Nandu1207/After-the-Status) | Yes | 27 | 1,435 |
| [Nikhil0075/ScalarXwisprflow](https://github.com/Nikhil0075/ScalarXwisprflow) | Yes | 346 | 78,395 |
| [Nitishamadeshiya/aaram-se](https://github.com/Nitishamadeshiya/aaram-se) | Yes | 26 | 5,775 |
| [omsrajput977/BolMunim](https://github.com/omsrajput977/BolMunim) | Yes | 81 | 20,079 |
| [OmxKamesh/voice-khata](https://github.com/OmxKamesh/voice-khata) | Yes | 46 | 6,022 |
| [Prathamesh9284/voiceopd-india-runs-on-voice](https://github.com/Prathamesh9284/voiceopd-india-runs-on-voice) | Yes | 130 | 5,403 |
| [Prathyusha-degala/JanSaathi](https://github.com/Prathyusha-degala/JanSaathi) | Yes | 11 | 1,524 |
| [Praveenraj15/NurseBuddy](https://github.com/Praveenraj15/NurseBuddy) | Yes | 10 | 878 |
| [reachmegyan3/bolkhata](https://github.com/reachmegyan3/bolkhata) | Yes | 39 | 9,446 |
| [RedPillCoder1/sauda](https://github.com/RedPillCoder1/sauda) | Yes | 75 | 6,796 |
| [rghvbgdi/wisprflow_eduflow](https://github.com/rghvbgdi/wisprflow_eduflow) | Yes | 33 | 3,518 |
| [ronitpahuja08/saakh](https://github.com/ronitpahuja08/saakh) | Yes | 32 | 3,450 |
| [Roshan15062006/AarogyaVaani-AI.](https://github.com/Roshan15062006/AarogyaVaani-AI.) | Yes | 0 | 0 |
| [saiganeshcurious/tula](https://github.com/saiganeshcurious/tula) | Yes | 22 | 3,346 |
| [SandeshSatishhNaik/bolobharo](https://github.com/SandeshSatishhNaik/bolobharo) | Yes | 13 | 6,233 |
| [sanjucoder-96/kaam-ki-rasid](https://github.com/sanjucoder-96/kaam-ki-rasid) | Yes | 28 | 6,279 |
| [Shivyoddha/kirana-saathi](https://github.com/Shivyoddha/kirana-saathi) | Yes | 46 | 6,388 |
| [shubhanshu-a32/Sahayata](https://github.com/shubhanshu-a32/Sahayata) | Yes | 16 | 1,493 |
| [staymotivated24rr-bot/clearn-build-for-bharat](https://github.com/staymotivated24rr-bot/clearn-build-for-bharat) | Yes | 28 | 3,744 |
| [subwaycookiecrunch/bazaar-maths](https://github.com/subwaycookiecrunch/bazaar-maths) | Yes | 22 | 8,417 |
| [suyashpradhan/haq-saathi](https://github.com/suyashpradhan/haq-saathi) | Yes | 125 | 8,779 |
| [tanilkumar0001/bol-ke-likho](https://github.com/tanilkumar0001/bol-ke-likho) | Yes | 16 | 2,710 |
| [TAYAASHRI/guru-mode](https://github.com/TAYAASHRI/guru-mode) | Yes | 10 | 1,587 |
| [UdaySoni32/cueify-web](https://github.com/UdaySoni32/cueify-web) | Yes | 51 | 8,753 |
| [varunvanteru/ScalerWisperFlowHackathon](https://github.com/varunvanteru/ScalerWisperFlowHackathon) | Yes | 30 | 5,781 |
| [vimalthanikachalam/CuriosityCorner](https://github.com/vimalthanikachalam/CuriosityCorner) | Yes | 12 | 705 |
| [Viscous106/lehja](https://github.com/Viscous106/lehja) | Yes | 23 | 2,040 |
| [VishaalPillay/Lawtion](https://github.com/VishaalPillay/Lawtion) | Yes | 68 | 3,290 |
| [Vitalii-Yemets/holdtotype](https://github.com/Vitalii-Yemets/holdtotype) | Unconfirmed | 251 | 72,804 |
| [Vivek492005/JARVIS-Elder-Mode](https://github.com/Vivek492005/JARVIS-Elder-Mode) | Yes | 20 | 1,656 |
| [WOODWERD/WOODWERD](https://github.com/WOODWERD/WOODWERD) | Unconfirmed | 0 | 0 |
| [Yashjadeja7/ponder](https://github.com/Yashjadeja7/ponder) | Yes | 47 | 17,907 |
| [yashsarkar1806-creator/marketing-ai-ideas](https://github.com/yashsarkar1806-creator/marketing-ai-ideas) | Unconfirmed | 0 | 0 |
| [yashvardhan24101-source/pehla-farq](https://github.com/yashvardhan24101-source/pehla-farq) | Unconfirmed | 51 | 6,096 |
| [zzhhub6/awesome-verified-free-ai](https://github.com/zzhhub6/awesome-verified-free-ai) | Unconfirmed | 1 | 37 |

## 29 November — verified follow-up improvements

The follow-up work focused on product reliability rather than the number of commits. Voice Khata now has confidence-aware speech recovery, exact all-customer dues and advances, confirmed full-balance repayment, Indian number fractions, safer payment-context parsing, data validation, resilient drafts, alias-aware ambiguity checks, local customer search and statements, and optional confirmation-first speech entry. All changes use the project's own implementation; no competitor source was copied.

At source commit `11b7a4e`, the isolated JavaScript regression harness passed 127 of 127 test callbacks: 81 parser, 44 simulated UI handler and 2 offline. These include a 500-case adversarial matrix and a deterministic 2,000-entry ledger comparison with an independent BigInt reference. This is not an independently validated ranking, proof of superior speech accuracy or a live shopkeeper test. Native Node, Docker and physical microphone validation remain outstanding.

## 29 November focused reliability check

A focused follow-up reviewed the public READMEs of [GallaVoice](https://github.com/U-Gaurav187/GullaVoice), [Khata Vaani](https://github.com/anupriya2104/khata-vaani), [BolKhata](https://github.com/hasu7/Bolkhata), [Bol Hisaab](https://github.com/rishinavroop22/bol-hisaab), [BoliBill](https://github.com/mahalebhavesh25/bolibill) and [Voice POS Bharat](https://github.com/ShivaGanesh1080-ops/voice-pos-bharat). The [Khata Vaani dialogue](https://github.com/anupriya2104/khata-vaani/blob/main/app/dialog.py), [Bol Hisaab intent router](https://github.com/rishinavroop22/bol-hisaab/blob/main/server/nlu/intents.js), and [BoliBill confirmation component](https://github.com/mahalebhavesh25/bolibill/blob/main/components/VerificationCard.tsx) were also inspected. No third-party code was executed or copied. README claims are not independently validated.

Voice Khata previously accepted any final transcript regardless of reported recognition confidence. A separate implementation now refuses low-confidence commands before the dialogue handler, preserves open financial reviews, stops hands-free, and offers an editable transcript. Explicit interim results are ignored. All 104 repository test callbacks (72 parser, 30 UI, 2 offline) passed in an isolated JavaScript harness with mocked browser and Node APIs; real-device testing is pending. This is a safety heuristic, not a speech accuracy measurement.

## 29 November source refresh across all tracks

Five GitHub search pages combined the event name, Scaler and Wispr, and Round 2 mentions. The search used the 28 November GitHub push-date boundary with no theme filter. The benchmark now names 559 repository records. GitHub activity and event mentions do not establish who has submitted. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

The refresh found 21 new public records. All 18 archives with selected code mentioned the event. The automated reader processed all **158,059 lines** across **1,478 selected UTF-8 source, test, and configuration files**. One repository contained no selected files. One had no branches and its archive returned 404. The remaining unconfirmed archive exceeded the download cap. The scan excluded dependencies, generated files, assets, lockfiles, credentials files, and oversized files. It ran no third-party code.

- Bol Hisaab checks a short spoken confirmation against localized negation terms. Ungal Kural's civic flow handles recognition errors and offers both voice and tap confirmation. Voice Khata checks for punctuation-free payment questions before drafting an entry. A synthesized Hindi run verified that the earlier parser produced a repayment intent from the exact Chrome transcript and the revised app left the ledger untouched. [Bol Hisaab intent routing](https://github.com/rishinavroop22/bol-hisaab/blob/main/server/nlu/intents.js#L62) · [Ungal Kural listening](https://github.com/dhivan-r-v/Ungal-Kural/blob/main/public/citizen.js#L213)
- BoliBill implements a separate confirmation card for parsed input. Voice Khata keeps its own draft and save controls, including a preview of the balance and an explicit discard action. [BoliBill confirmation card](https://github.com/mahalebhavesh25/bolibill/blob/main/components/VerificationCard.tsx#L296)

| Repository | Event mentioned | Files | Lines |
| --- | --- | ---: | ---: |
| [1919-14/ASHA-Voice](https://github.com/1919-14/ASHA-Voice) | Yes | 24 | 949 |
| [adityax-ux/vaxo](https://github.com/adityax-ux/vaxo) | Yes | 1 | 14 |
| [agarwal-tanmay-work/ankahi](https://github.com/agarwal-tanmay-work/ankahi) | Yes | 43 | 3,294 |
| [bharatvamsi34/aquarakshak](https://github.com/bharatvamsi34/aquarakshak) | Yes | 70 | 13,414 |
| [dhaanish597/Kural-OPD](https://github.com/dhaanish597/Kural-OPD) | Yes | 154 | 11,363 |
| [dhivan-r-v/Ungal-Kural](https://github.com/dhivan-r-v/Ungal-Kural) | Yes | 17 | 2,774 |
| [harshkawatra11/swasthyagrid](https://github.com/harshkawatra11/swasthyagrid) | Yes | 514 | 63,494 |
| [mahalebhavesh25/bolibill](https://github.com/mahalebhavesh25/bolibill) | Yes | 24 | 4,189 |
| [mnizam29091990-cmd/zabaan](https://github.com/mnizam29091990-cmd/zabaan) | Yes | 295 | 22,002 |
| [nitya-prakash-pandey-2005/shrutismriti](https://github.com/nitya-prakash-pandey-2005/shrutismriti) | Yes | 89 | 5,940 |
| [ompatelz/SamajhCheck](https://github.com/ompatelz/SamajhCheck) | Yes | 39 | 3,947 |
| [rishinavroop22/bol-hisaab](https://github.com/rishinavroop22/bol-hisaab) | Yes | 46 | 5,238 |
| [sankett13/Voice-First-Form-Assistant](https://github.com/sankett13/Voice-First-Form-Assistant) | Yes | 34 | 2,749 |
| [ShivaGanesh1080-ops/voice-pos-bharat](https://github.com/ShivaGanesh1080-ops/voice-pos-bharat) | Yes | 35 | 5,051 |
| [shubham-d-yadav/NIRNAY](https://github.com/shubham-d-yadav/NIRNAY) | Yes | 51 | 5,115 |
| [srivastavnik97-lgtm/bhashasetu](https://github.com/srivastavnik97-lgtm/bhashasetu) | Yes | 4 | 652 |
| [syedasakinahurriya/DairyVoice](https://github.com/syedasakinahurriya/DairyVoice) | Yes | 10 | 2,037 |
| [Ujjwalkumar-pm/Bolo](https://github.com/Ujjwalkumar-pm/Bolo) | Unconfirmed | 0 | 0 |
| [vasantibendre06/MunimJi-India-Runs-On-Voice](https://github.com/vasantibendre06/MunimJi-India-Runs-On-Voice) | Yes | 0 | 0 |
| [Vishu-007/Scaler-x-wispr-](https://github.com/Vishu-007/Scaler-x-wispr-) | Yes | 0 | 0 |
| [yugalbansal/bolo_kaam_do](https://github.com/yugalbansal/bolo_kaam_do) | Yes | 28 | 5,837 |

## 28 November interruption and recovery comparison

Three more passes searched the event name, organizer and sponsor names, the event URL, Round 2 mentions, and the public event topic. They used the 28 November GitHub push-date boundary and paginated the broad results. No theme or problem-statement filter was used. The new and previous tables together name 538 distinct repository records. The public organizer dashboard provides no submission roster, so submission status remains unverified. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

| Set | New records | With selected code | Selected files | Lines read |
| --- | ---: | ---: | ---: | ---: |
| All new public search matches | 74 | 70 | 5,564 | 958,301 |
| Event named in metadata or README | 67 | 63 | 5,158 | 905,429 |

The automated review read every line of the selected UTF-8 source, tests, and configuration without executing any third-party code. It skipped dependency and generated directories, lockfiles, binaries, credentials files, and oversize files. Three public snapshots had no matching files and one archive returned HTTP 404. Search results changed between passes as GitHub indexed activity.

- Bolo's meal logger asks for a retry after a low-confidence final transcript. Khata Vaani uses an explicit pending dialogue and can switch to a prefilled manual entry after failed attempts. Voice Khata now keeps an already-open repayment draft and any unapplied edit when a balance or totals question arrives, or when the next transcript is incomplete, off-topic or ambiguous. The code was implemented in Voice Khata's existing command handler. [Bolo recognition handler](https://github.com/dancerscooby/bolo/blob/main/app.js#L257) · [Khata Vaani dialogue](https://github.com/anupriya2104/khata-vaani/blob/main/app/dialog.py#L103)
- Bolo chat separates the edited draft from the transcript it heard. Voice Khata's regression verifies that an amount typed into an open review survives a spoken totals question and still requires review before saving. Chrome also recognized synthesized Hindi offline and returned the saved ₹200 balance while the ₹1,000 draft remained open. [Bolo chat state](https://github.com/KTPhantom/bolo-scaler-x-wisprflow/blob/main/src/store/useBoloStore.ts#L257)

| Repository | Event match | Files | Lines |
| --- | --- | ---: | ---: |
| [12345sud/AshaScribe](https://github.com/12345sud/AshaScribe) | Yes | 23 | 5,756 |
| [abhi-0404/munshi-thekedar](https://github.com/abhi-0404/munshi-thekedar) | Yes | 79 | 23,219 |
| [Abhiram-pixel123/Yukti](https://github.com/Abhiram-pixel123/Yukti) | Yes | 31 | 2,838 |
| [ajaykumar-bandi/mazdoormate-ai](https://github.com/ajaykumar-bandi/mazdoormate-ai) | Yes | 127 | 15,838 |
| [AkhilaAtelli/CivicVoice](https://github.com/AkhilaAtelli/CivicVoice) | Yes | 6 | 1,789 |
| [Anil-matcha/awesome-open-source-saas-alternatives](https://github.com/Anil-matcha/awesome-open-source-saas-alternatives) | Unclear or unrelated | 17 | 6,399 |
| [AnimeshJhawar/dawadar](https://github.com/AnimeshJhawar/dawadar) | Yes | 7 | 898 |
| [anirudh-mulky/CareVoice](https://github.com/anirudh-mulky/CareVoice) | Yes | 264 | 27,723 |
| [anupriya2104/khata-vaani](https://github.com/anupriya2104/khata-vaani) | Yes | 22 | 4,403 |
| [Apd108/Smriti](https://github.com/Apd108/Smriti) | Yes | 21 | 10,294 |
| [aravind-showcasemetech/showcaseme-for-business](https://github.com/aravind-showcasemetech/showcaseme-for-business) | Yes | 61 | 6,685 |
| [asiiyaah/accivoice-kerala](https://github.com/asiiyaah/accivoice-kerala) | Yes | 64 | 1,788 |
| [Ataxia-x/phir-bolo](https://github.com/Ataxia-x/phir-bolo) | Yes | 29 | 5,555 |
| [ayushman1511/awaaz-diary](https://github.com/ayushman1511/awaaz-diary) | Yes | 26 | 2,492 |
| [BinaryBeast1209/Pension-Zinda-Hai](https://github.com/BinaryBeast1209/Pension-Zinda-Hai) | Yes | 173 | 23,783 |
| [chiragmaru085-glitch/Yeter](https://github.com/chiragmaru085-glitch/Yeter) | Yes | 18 | 569 |
| [Ck-Vivek/rastapilot](https://github.com/Ck-Vivek/rastapilot) | Yes | 17 | 2,821 |
| [dancerscooby/bolo](https://github.com/dancerscooby/bolo) | Yes | 4 | 1,235 |
| [DewashishCodes/thahaka](https://github.com/DewashishCodes/thahaka) | Yes | 70 | 4,551 |
| [Dhruv-Deku/meghnaad](https://github.com/Dhruv-Deku/meghnaad) | Yes | 196 | 18,574 |
| [dsaidinesh/nani-storyteller](https://github.com/dsaidinesh/nani-storyteller) | Yes | 64 | 9,431 |
| [Eshwar06-CY/NidanFlow](https://github.com/Eshwar06-CY/NidanFlow) | Yes | 75 | 10,608 |
| [Gangireddypavan/Scaler-Wispr-Little-learn](https://github.com/Gangireddypavan/Scaler-Wispr-Little-learn) | Yes | 1 | 1,107 |
| [groupofkingmaker-coder/voice-ticket](https://github.com/groupofkingmaker-coder/voice-ticket) | Yes | 2 | 106 |
| [HarshiniB2604/sun-ke-sign](https://github.com/HarshiniB2604/sun-ke-sign) | Yes | 22 | 3,258 |
| [hasu7/Bolkhata](https://github.com/hasu7/Bolkhata) | Yes | 2 | 2,522 |
| [Haze-dev1/Ovoz_Scaler-X-Wisprflow](https://github.com/Haze-dev1/Ovoz_Scaler-X-Wisprflow) | Yes | 0 | 0 |
| [hisir-sys/khatavaani](https://github.com/hisir-sys/khatavaani) | Yes | 37 | 4,516 |
| [Karthikdebuger/voicedhanda](https://github.com/Karthikdebuger/voicedhanda) | Yes | 15 | 5,465 |
| [keermani006/ScalerXFlow](https://github.com/keermani006/ScalerXFlow) | Unclear or unrelated | 98 | 16,423 |
| [ketanasindhusomisetty/Scaler_X_WisprFlow_Hackathon_ASHA-Vani](https://github.com/ketanasindhusomisetty/Scaler_X_WisprFlow_Hackathon_ASHA-Vani) | Yes | 0 | 0 |
| [KTPhantom/bolo-scaler-x-wisprflow](https://github.com/KTPhantom/bolo-scaler-x-wisprflow) | Yes | 45 | 3,904 |
| [kunal144-GH/local-ai-chat](https://github.com/kunal144-GH/local-ai-chat) | Unclear or unrelated | 17 | 5,596 |
| [kushagra31-coder/voice-first](https://github.com/kushagra31-coder/voice-first) | Yes | 74 | 6,678 |
| [L-X-T/ng-agentic](https://github.com/L-X-T/ng-agentic) | Unclear or unrelated | 30 | 1,119 |
| [lavetisreenivaswork1987-alt/voice2future](https://github.com/lavetisreenivaswork1987-alt/voice2future) | Yes | 5 | 246 |
| [mahilimbachiya03-art/Wise-ear](https://github.com/mahilimbachiya03-art/Wise-ear) | Yes | 10 | 694 |
| [manideeprudroju/repair-verse](https://github.com/manideeprudroju/repair-verse) | Yes | 50 | 7,070 |
| [ManiKanta006/janvaani-india-runs-on-voice](https://github.com/ManiKanta006/janvaani-india-runs-on-voice) | Unclear or unrelated | 29 | 5,760 |
| [mayankranjan-dev/Parichay_In](https://github.com/mayankranjan-dev/Parichay_In) | Yes | 38 | 3,409 |
| [meet2124/GarageBol](https://github.com/meet2124/GarageBol) | Yes | 61 | 3,921 |
| [mohithdampuru-design/gather-kinora-voice](https://github.com/mohithdampuru-design/gather-kinora-voice) | Yes | 52 | 968 |
| [Myraaavenkateshhh-design/Voicepath](https://github.com/Myraaavenkateshhh-design/Voicepath) | Yes | 8 | 1,982 |
| [Nandu1729/sayslip](https://github.com/Nandu1729/sayslip) | Yes | 26 | 2,499 |
| [naveenh760/Saathi-Voice](https://github.com/naveenh760/Saathi-Voice) | Yes | 12 | 4,747 |
| [NickXBT/bolohelp](https://github.com/NickXBT/bolohelp) | Yes | 37 | 10,724 |
| [NivedhGovil/VoiceUstaad](https://github.com/NivedhGovil/VoiceUstaad) | Yes | 80 | 17,209 |
| [palani1492/first-voice](https://github.com/palani1492/first-voice) | Yes | 73 | 13,159 |
| [pallavigoud07/VocalDine](https://github.com/pallavigoud07/VocalDine) | Yes | 10 | 877 |
| [peeyusha06/ekvakya](https://github.com/peeyusha06/ekvakya) | Yes | 12 | 1,635 |
| [pranavswaroop17-pixel/Kissan-Awaz](https://github.com/pranavswaroop17-pixel/Kissan-Awaz) | Yes | 48 | 751 |
| [Prithu-specs/thinksync-buddy-web](https://github.com/Prithu-specs/thinksync-buddy-web) | Yes | 32 | 4,615 |
| [Priyaanshuuu/Disha](https://github.com/Priyaanshuuu/Disha) | Yes | 0 | 0 |
| [revanntdikshit729-oss/voiceflow__1](https://github.com/revanntdikshit729-oss/voiceflow__1) | Yes | 75 | 21,779 |
| [rohith871/dhvaniwork](https://github.com/rohith871/dhvaniwork) | Yes | 16 | 6,083 |
| [sablevishal495-a11y/aankhonkebina](https://github.com/sablevishal495-a11y/aankhonkebina) | Yes | 19 | 4,315 |
| [Sachitt-AV-08/sahayakai-voice-prototype](https://github.com/Sachitt-AV-08/sahayakai-voice-prototype) | Yes | 2,288 | 475,494 |
| [saiganeshcurious/ganana](https://github.com/saiganeshcurious/ganana) | Yes | 20 | 2,737 |
| [sakshamsingh7/ASHA-Saathi--voice-hackathon-project](https://github.com/sakshamsingh7/ASHA-Saathi--voice-hackathon-project) | Yes | 53 | 5,183 |
| [Sankalp-gupta1/Reverse-engineer-anything](https://github.com/Sankalp-gupta1/Reverse-engineer-anything) | Unclear or unrelated | 9 | 1,084 |
| [shali-niii/onRepeat](https://github.com/shali-niii/onRepeat) | Yes | 0 | 0 |
| [Simranmahto12/vaani-flow](https://github.com/Simranmahto12/vaani-flow) | Yes | 58 | 11,384 |
| [SparshSunilNaik/Vaani](https://github.com/SparshSunilNaik/Vaani) | Yes | 79 | 26,171 |
| [Suryanshsaraf/skyguard-voice](https://github.com/Suryanshsaraf/skyguard-voice) | Yes | 137 | 10,972 |
| [tanmayarorax/nabz](https://github.com/tanmayarorax/nabz) | Yes | 86 | 33,922 |
| [vaishali-rgb/kisan-decision-ai-](https://github.com/vaishali-rgb/kisan-decision-ai-) | Yes | 58 | 6,319 |
| [Vardhansaigadde/VOICE-FIRST-PROJECT](https://github.com/Vardhansaigadde/VOICE-FIRST-PROJECT) | Yes | 19 | 3,141 |
| [vbtgongithub/nyayadoot](https://github.com/vbtgongithub/nyayadoot) | Yes | 16 | 1,330 |
| [Veenum-SVJ/WisprLite](https://github.com/Veenum-SVJ/WisprLite) | Unclear or unrelated | 206 | 16,491 |
| [vyavahareyash/nischay](https://github.com/vyavahareyash/nischay) | Yes | 21 | 1,888 |
| [yashwanth-maram/asha-saathi](https://github.com/yashwanth-maram/asha-saathi) | Yes | 10 | 1,384 |
| [yukyk/awaazPay](https://github.com/yukyk/awaazPay) | Yes | 30 | 4,712 |
| [yunus5603/AI-Muneeb](https://github.com/yunus5603/AI-Muneeb) | Yes | 17 | 2,643 |
| [YuvrajDaga/sirenvaani](https://github.com/YuvrajDaga/sirenvaani) | Yes | 27 | 3,060 |

## 28 November refresh across all tracks

Four GitHub repository searches covered the event name, Scaler and Wispr, Build for Bharat, and the public event topic. The search paginated the broader and exact event-name results and used the 27 November update boundary to find newer public activity. No theme filter was applied. The current and earlier tables name 464 distinct repository records. The earlier pass assessed additional records that it did not list by name, so overlap with those earlier records could not be checked. GitHub search results and project descriptions do not establish who formally submitted. The public organizer pages provide no roster for checking that. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

| Set | New repository records | With selected source | Source, test and configuration files | Lines |
| --- | ---: | ---: | ---: | ---: |
| All new search matches | 306 | 294 | 19,861 | 3,858,188 |
| Event match in description or README | 211 | 205 | 9,432 | 1,450,479 |

An automated reader processed every line in the selected UTF-8 source, test, and configuration files. It did not execute external code. It skipped dependencies, generated outputs, lockfiles, binary assets, and per-file oversize inputs. Two archives above the size limit were recovered by reading their public source files through the GitHub tree API. One archive returned 404 and four other archives exceeded the scan limit. A manual code review covered representative workflows.

| Code inspected | Finding and implementation decision |
| --- | --- |
| Bolo Tutor speech output · education | It accounts for voices that load asynchronously and a missing Telugu voice. Voice Khata listens for changes to the browser's voice list and clears its warning when a suitable local voice appears. The shopkeeper starts the next mic session. If the browser has no local voice, the app preserves the receipt on screen. [Speech output](https://github.com/jassu-Workspace/bolo-tutor/blob/main/frontend/src/speak.ts#L78) |
| SevaBol offline browser checks · civic services | The test verifies that the service worker controls the page before switching offline. Voice Khata's browser check verifies the service worker before the offline reload and checks the saved balance and undo afterward. [Browser test](https://github.com/ArunKumar-rmkec/sevabol/blob/main/e2e/pwa.spec.ts#L4) |
| KiranaTalk browser checks · small business | Its test verifies that a missing speech key leaves typed ordering available. Voice Khata supports typed ledger entry without keys. In optional on-device mode the app requests local recognition and selects a local reply voice. [Browser test](https://github.com/pasumarthishyam/KiranaTalk/blob/main/e2e/smoke.spec.ts) |

The comparison supports claims about the tested paths. It does not establish an overall ranking or comparative recognition accuracy. Voice Khata's reply handling and ledger logic were implemented in its existing code.

## 27 November source review

The scan covered the five tracks of Scaler × Wispr Flow’s India Runs on Voice as of 27 November 2026. It compares public GitHub snapshots. The organizer’s public dashboard did not provide a submission roster, so these counts establish search coverage and code reviewed. A repository mention cannot establish whether the project was submitted or accepted. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

## Coverage

| Set | Repositories | Repositories with selected source | Source, test and configuration files | Lines |
| --- | ---: | ---: | ---: | ---: |
| All unique search results | 105 | 95 | 4,282 | 672,034 |
| Repositories with a matched event mention | 82 | 77 | 3,284 | 491,677 |

GitHub queries combined the event name, Scaler and Wispr variants, Build for Bharat, Round 2, and public topics. Each discovered default branch was scanned line by line by an automated source reader. The scan selected source, tests, and configuration by file type. It excluded dependency folders, common build output, lockfiles, minified artifacts, credentials files, media, and binaries. Zero-file rows had no files matching that selection. Representative implementations were then read manually. Third-party code was inspected without execution or reuse.

## Cross-track findings

| Example | Code inspected | Application to Voice Khata |
| --- | --- | --- |
| Bol-Khata · small business | The service worker supplies local app assets after a network failure. Command tests distinguish transactions from other spoken actions. [Worker](https://github.com/sahilgupta145sg-coder/bol-khata/blob/main/public/sw.js#L1) · [Tests](https://github.com/sahilgupta145sg-coder/bol-khata/blob/main/test/commands.test.js#L25) | Voice Khata caches its static shell. A noisy repayment with two amounts asks for a complete retry. |
| GallaVoice and Maata Khata · small business | GallaVoice displays a staged transaction and a confirmation choice. Maata Khata’s manual form suggests known customers and provides editable bill fields. [Staged screen](https://github.com/U-Gaurav187/GullaVoice/blob/master/src/components/StagingCard.jsx#L27) · [Form](https://github.com/ankithareddy08/maata-khata/blob/main/app/page.tsx#L406) | The Voice Khata review allows the customer, transaction type and amount to be corrected in place. Saving stays disabled until the revised proposal is reviewed. |
| PoshanVaani · healthcare | Its dialogue engine returns to the requested field after an implausible reading. Saving is a separate confirmation step. [Dialogue engine](https://github.com/aithal007/poshanvaani/blob/main/web/src/lib/engine.ts#L231) | A wrong interpreted amount can be corrected and read back before the ledger changes. |
| BolNagar · civic services | API tests distinguish a complete draft from one that should ask for clarification. [API tests](https://github.com/abinivesh-m/BolNagar/blob/main/tests/test_api.py#L24) | The interruption regression checks the visible prompt and verifies that neither a draft nor a ledger entry is created. |
| Missed Call Maths · education | Dialogue tests exercise different complete paths with seeded inputs. [Dialogue tests](https://github.com/RohanGlitched/missed-call-maths/blob/main/test/engine.test.js#L20) | Judges can try the standard ledger and recovery scenarios in an isolated practice ledger. |
| Bol Pay · everyday access | The state machine handles corrections before advancing beyond confirmation. [Dialogue](https://github.com/utsavpathak222-beep/bol-pay/blob/master/app/dialogue.py#L343) | An edited proposal requires a fresh review, and an attempted confirmation during editing leaves the ledger unchanged. |
| Order Kural and BolRelay · adjacent workflows | The Order Kural tests cover failed confirmation and atomic writes. BolRelay’s persistence test preserves malformed data on failed save. [Order tests](https://github.com/kb2326/order-kural/blob/main/tests/flow/test_pieces.py#L122) · [Persistence tests](https://github.com/GODOSTROYER/BolRelay/blob/main/e2e/persistence.test.ts#L45) | Voice Khata retains its checks for write safety, stale corrections, backup validation and separate practice storage. |

The resulting entry focuses on a single operation judges can verify in minutes. Record a ₹300 credit sale, refuse an interrupted repayment, fix a proposed ₹1,000 repayment to ₹100, save and see ₹200 outstanding. A network loss still allows typed and manual entry after the app shell is cached. The parser, ledger, practice data, and comparison scenarios are Voice Khata implementations. The scan does not establish a rank, live recognition accuracy, or user adoption.

## Follow-up scan across all tracks

A second scan on 27 November 2026 paginated the broad Scaler × Wispr search and added exact event-name, Round 2, and topic searches. It found 145 previously unlisted repositories. Of the 111 archives inspected, 98 contained selected source, tests, or configuration. An automated reader scanned all 1,039,391 lines across 5,601 selected files. Within the 53 additional event mentions, 47 repos had selected files, totaling 374,207 lines across 2,107 files.

GitHub reported 15 candidates as empty. Another 12 were collections of links to other projects, and seven were large search matches without an event match in their repository metadata. Generated transcript and report directories were excluded along with dependencies, media, binary files, lockfiles, and credential files. Across both passes, 250 unique search results were inventoried or assessed and 193 had selected source. The organizer dashboard provides no public roster for checking whether any of these repos were officially submitted. [Organizer dashboard](https://hackos.scaler.com/wispr/dashboard.html)

| Code reviewed manually | Finding | Voice Khata change |
| --- | --- | --- |
| Pakka Bol supplier delivery tests | A repeated challan for the same customer is rejected as a duplicate. [API test](https://github.com/Krishsharmaaaaaa/Pakka-Bol/blob/main/tests/test_api.py#L64) | Ledger entries do not have challan numbers. Voice Khata uses the customer account, transaction type, exact amount and a one-minute window to flag a possible repeat, including an entry saved from a second tab. A separate legitimate transaction can still be confirmed. |
| Pakka order reducer | The order flow tracks ambiguous mentions and read-back corrections before finalizing an order. [Reducer](https://github.com/p4rthh/pakka/blob/main/src/engine/reducer.ts#L46) | Voice Khata keeps the proposed entry visible when a normal confirmation encounters a repeat. It asks for a deliberate second confirmation and rechecks the ledger at save time. |
| Patra document reader | A citation field can be read aloud, confirmed or corrected from the screen. [Field controls](https://github.com/ROHITCRAFTSYT/patra/blob/main/src/patra/web/app.js#L492) | Voice Khata keeps editing and confirmation available on screen and adds a named, microphone-free undo in transaction history. The implementation is specific to the ledger. |

## Initial repository scan inventory

| Public GitHub repository | Event mentioned | Files | Lines |
| --- | --- | ---: | ---: |
| [Aangi-Shah1234/suno-sakhi](https://github.com/Aangi-Shah1234/suno-sakhi) | Yes | 10 | 2,577 |
| [abinivesh-m/BolNagar](https://github.com/abinivesh-m/BolNagar) | Yes | 23 | 7,122 |
| [abusaad-spec/bolkar-hisaab](https://github.com/abusaad-spec/bolkar-hisaab) | Yes | 5 | 1,205 |
| [Aditya-galaxy/bolo](https://github.com/Aditya-galaxy/bolo) | Yes | 18 | 696 |
| [Adwaith-R-Nair/Samjho](https://github.com/Adwaith-R-Nair/Samjho) | Yes | 43 | 6,182 |
| [aithal007/poshanvaani](https://github.com/aithal007/poshanvaani) | Yes | 52 | 8,236 |
| [akhilsu/alavu](https://github.com/akhilsu/alavu) | Yes | 8 | 360 |
| [Akshit-Singh-00/DabbaBol](https://github.com/Akshit-Singh-00/DabbaBol) | Yes | 5 | 117 |
| [Altamashazam7/bolkhata](https://github.com/Altamashazam7/bolkhata) | Yes | 17 | 1,981 |
| [alwayspositivevibes/Awaaz-Suraksha-App](https://github.com/alwayspositivevibes/Awaaz-Suraksha-App) | Yes | 17 | 3,774 |
| [amantebriwal4321/janvaani-voice](https://github.com/amantebriwal4321/janvaani-voice) | Yes | 33 | 4,699 |
| [ankithareddy08/maata-khata](https://github.com/ankithareddy08/maata-khata) | Yes | 25 | 3,372 |
| [AnoopRanjan/aisitesmatrix](https://github.com/AnoopRanjan/aisitesmatrix) | Unclear or unrelated | 12 | 898 |
| [ArockiyaOssia/carering](https://github.com/ArockiyaOssia/carering) | Yes | 8 | 1,503 |
| [aryancodes-dev/aryancodes-dev](https://github.com/aryancodes-dev/aryancodes-dev) | Yes | 0 | 0 |
| [asankhua/KaamBill](https://github.com/asankhua/KaamBill) | Yes | 179 | 55,849 |
| [Ash052006/BolKhata](https://github.com/Ash052006/BolKhata) | Yes | 38 | 1,986 |
| [AymaanPathan/oggy](https://github.com/AymaanPathan/oggy) | Unclear or unrelated | 83 | 19,970 |
| [ayushjhaa1187-spec/YOJANA_SAATHI](https://github.com/ayushjhaa1187-spec/YOJANA_SAATHI) | Yes | 63 | 5,754 |
| [BharathReddyRamasani/sarkar-sakhi](https://github.com/BharathReddyRamasani/sarkar-sakhi) | Yes | 45 | 5,619 |
| [Blop77/khata-dost-voice](https://github.com/Blop77/khata-dost-voice) | Yes | 24 | 3,253 |
| [bot80-alt/visio](https://github.com/bot80-alt/visio) | Unclear or unrelated | 64 | 7,640 |
| [Briefatto/design-md-gallery](https://github.com/Briefatto/design-md-gallery) | Unclear or unrelated | 1 | 33 |
| [Chakali-Venkateswarlu/swavox-assist](https://github.com/Chakali-Venkateswarlu/swavox-assist) | Yes | 48 | 2,443 |
| [chandan52-del/dukkhan-sathi](https://github.com/chandan52-del/dukkhan-sathi) | Yes | 0 | 0 |
| [Chatriyan17/Wisprflow-portfolio](https://github.com/Chatriyan17/Wisprflow-portfolio) | Unclear or unrelated | 54 | 15,112 |
| [CodacultureEcosystems/VoxBox](https://github.com/CodacultureEcosystems/VoxBox) | Unclear or unrelated | 23 | 5,428 |
| [codedbygo/BashaBuddy](https://github.com/codedbygo/BashaBuddy) | Yes | 23 | 2,209 |
| [ekta1006/visionvoice-ai](https://github.com/ekta1006/visionvoice-ai) | Yes | 66 | 6,574 |
| [flashvenkat/sunoclinic](https://github.com/flashvenkat/sunoclinic) | Yes | 25 | 3,583 |
| [francisreubenr-rvu/kirana-ledger](https://github.com/francisreubenr-rvu/kirana-ledger) | Yes | 35 | 7,214 |
| [ghareshshinde/bizguard-voice](https://github.com/ghareshshinde/bizguard-voice) | Yes | 5 | 846 |
| [GODOSTROYER/BolRelay](https://github.com/GODOSTROYER/BolRelay) | Yes | 56 | 13,594 |
| [harshareddy-bathala/bol-register](https://github.com/harshareddy-bathala/bol-register) | Yes | 89 | 8,968 |
| [HarshitaAdlakha/signoff](https://github.com/HarshitaAdlakha/signoff) | Unclear or unrelated | 49 | 5,271 |
| [ishandutta2007/Awesome-Meeting-Intelligence-AI-Transcription](https://github.com/ishandutta2007/Awesome-Meeting-Intelligence-AI-Transcription) | Unclear or unrelated | 1 | 1 |
| [ishandutta2007/Awesome-Speech-Conversation-Analytics](https://github.com/ishandutta2007/Awesome-Speech-Conversation-Analytics) | Unclear or unrelated | 1 | 1 |
| [jahfarth/kadai-khata](https://github.com/jahfarth/kadai-khata) | Yes | 18 | 1,065 |
| [kaushalnandaniya/RozHisaab](https://github.com/kaushalnandaniya/RozHisaab) | Yes | 33 | 4,205 |
| [kb2326/order-kural](https://github.com/kb2326/order-kural) | Yes | 36 | 1,932 |
| [ketarora/Munshi](https://github.com/ketarora/Munshi) | Yes | 78 | 11,298 |
| [Kkt04/ASHA-Awaaz](https://github.com/Kkt04/ASHA-Awaaz) | Yes | 91 | 16,733 |
| [LalithAditya09999/voice-activated-workflow](https://github.com/LalithAditya09999/voice-activated-workflow) | Yes | 40 | 3,695 |
| [macora-apps/macora](https://github.com/macora-apps/macora) | Unclear or unrelated | 0 | 0 |
| [manasvignesh/VAAK](https://github.com/manasvignesh/VAAK) | Yes | 72 | 10,366 |
| [micneeraj/dawashield-voice](https://github.com/micneeraj/dawashield-voice) | Yes | 148 | 15,941 |
| [mjmirza/awesome-trending](https://github.com/mjmirza/awesome-trending) | Unclear or unrelated | 5 | 6,415 |
| [mohammedimthiyashs-ui/Scaler-WisperFlow-Round2](https://github.com/mohammedimthiyashs-ui/Scaler-WisperFlow-Round2) | Yes | 0 | 0 |
| [Mouriyan-gandhi/AI-VOICE-AGENT---MULTIPURPOSE](https://github.com/Mouriyan-gandhi/AI-VOICE-AGENT---MULTIPURPOSE) | Yes | 72 | 10,867 |
| [Mouriyan-gandhi/vaksetu-your-voice-agent](https://github.com/Mouriyan-gandhi/vaksetu-your-voice-agent) | Yes | 72 | 10,867 |
| [MSAbhishek22/bolopadhai](https://github.com/MSAbhishek22/bolopadhai) | Yes | 25 | 2,021 |
| [Nah-I-d-hack/wispr-hackathon-2026](https://github.com/Nah-I-d-hack/wispr-hackathon-2026) | Yes | 35 | 4,372 |
| [nehaiqoo-source/awaaz-civic-services](https://github.com/nehaiqoo-source/awaaz-civic-services) | Yes | 148 | 11,147 |
| [NikhilMamilla/WisprFlow-X-Scalar](https://github.com/NikhilMamilla/WisprFlow-X-Scalar) | Yes | 55 | 3,752 |
| [Nithish7680/kaasupesu](https://github.com/Nithish7680/kaasupesu) | Yes | 13 | 2,768 |
| [nivedhitaramu/bol-bazaar](https://github.com/nivedhitaramu/bol-bazaar) | Yes | 111 | 11,381 |
| [ParasAdlakha/signoff](https://github.com/ParasAdlakha/signoff) | Unclear or unrelated | 49 | 5,271 |
| [patekarvijay262-spec/spoker-agent](https://github.com/patekarvijay262-spec/spoker-agent) | Unclear or unrelated | 226 | 25,784 |
| [pawandev776/bolosaathi-boloform](https://github.com/pawandev776/bolosaathi-boloform) | Yes | 5 | 1,146 |
| [perfect7613/chirpkey](https://github.com/perfect7613/chirpkey) | Yes | 13 | 1,792 |
| [prashijain-ai/wispr-flow-portfolio-prashi](https://github.com/prashijain-ai/wispr-flow-portfolio-prashi) | Unclear or unrelated | 0 | 0 |
| [princejsps12-ux/asha-saathi](https://github.com/princejsps12-ux/asha-saathi) | Yes | 63 | 7,244 |
| [priyadarshinir2228/SymptomSaathi-WisprFlow_Scaler-](https://github.com/priyadarshinir2228/SymptomSaathi-WisprFlow_Scaler-) | Unclear or unrelated | 0 | 0 |
| [r1shabhsharma05/RAKSHIO](https://github.com/r1shabhsharma05/RAKSHIO) | Yes | 84 | 4,944 |
| [rajeshmediboina596-droid/golden-hour-fraud-saathi](https://github.com/rajeshmediboina596-droid/golden-hour-fraud-saathi) | Unclear or unrelated | 77 | 7,298 |
| [ranjananoop47/AiToolsPortal](https://github.com/ranjananoop47/AiToolsPortal) | Unclear or unrelated | 12 | 941 |
| [Ravichandranayakar/kiranaflow](https://github.com/Ravichandranayakar/kiranaflow) | Yes | 20 | 2,262 |
| [raviroy761/bolkhata-voice](https://github.com/raviroy761/bolkhata-voice) | Yes | 2 | 1,158 |
| [rbzsparks/srl-adult-prolific](https://github.com/rbzsparks/srl-adult-prolific) | Unclear or unrelated | 59 | 10,984 |
| [reddyadhvik-max/tutee](https://github.com/reddyadhvik-max/tutee) | Yes | 20 | 1,886 |
| [RohanGlitched/ghar-bhet](https://github.com/RohanGlitched/ghar-bhet) | Yes | 35 | 8,356 |
| [RohanGlitched/missed-call-maths](https://github.com/RohanGlitched/missed-call-maths) | Yes | 24 | 2,894 |
| [roybishal362/WisperFlow---Story---Bishal-Roy-](https://github.com/roybishal362/WisperFlow---Story---Bishal-Roy-) | Unclear or unrelated | 52 | 4,110 |
| [Ruchit-Developer/voice-khata-copilot](https://github.com/Ruchit-Developer/voice-khata-copilot) | Yes | 12 | 683 |
| [SagarPanchal-hub/Scalar_x_WisprFlow-Spectra](https://github.com/SagarPanchal-hub/Scalar_x_WisprFlow-Spectra) | Unclear or unrelated | 0 | 0 |
| [Sahaj1207/arzi](https://github.com/Sahaj1207/arzi) | Yes | 94 | 7,347 |
| [sahilgupta145sg-coder/bol-khata](https://github.com/sahilgupta145sg-coder/bol-khata) | Yes | 14 | 3,993 |
| [sakshi12saboo/bolo-khata](https://github.com/sakshi12saboo/bolo-khata) | Yes | 78 | 7,011 |
| [samriiddhisingh/RaktSetu](https://github.com/samriiddhisingh/RaktSetu) | Yes | 1 | 202 |
| [saumyasingh-111/ignishuntech](https://github.com/saumyasingh-111/ignishuntech) | Unclear or unrelated | 34 | 8,055 |
| [shub240-del/Dukan](https://github.com/shub240-del/Dukan) | Yes | 79 | 13,195 |
| [Shudhanshu9122/VaakSetu](https://github.com/Shudhanshu9122/VaakSetu) | Yes | 77 | 10,996 |
| [Shwetajadha07/voicekhata-ai](https://github.com/Shwetajadha07/voicekhata-ai) | Yes | 16 | 7,153 |
| [srujithhn/docagent-lite](https://github.com/srujithhn/docagent-lite) | Yes | 113 | 8,785 |
| [srujithhn/docagent-voice](https://github.com/srujithhn/docagent-voice) | Yes | 17 | 1,986 |
| [srujithhn/srujithhn](https://github.com/srujithhn/srujithhn) | Yes | 0 | 0 |
| [stimpy3/nirhast](https://github.com/stimpy3/nirhast) | Yes | 21 | 2,349 |
| [sujitnayak-web/Dadi-Dada-Dawai-Saathi-A-Scaler-Wispr-Flow-hackathon-](https://github.com/sujitnayak-web/Dadi-Dada-Dawai-Saathi-A-Scaler-Wispr-Flow-hackathon-) | Yes | 68 | 54,759 |
| [sunenterprisesed-hub/voicebill-tamil-grocery](https://github.com/sunenterprisesed-hub/voicebill-tamil-grocery) | Yes | 20 | 1,471 |
| [SyamKumarN/arrival-voice-guide](https://github.com/SyamKumarN/arrival-voice-guide) | Yes | 28 | 6,081 |
| [Tanish9022/MandiLedger](https://github.com/Tanish9022/MandiLedger) | Yes | 33 | 3,035 |
| [TentacioPro/NammaKural](https://github.com/TentacioPro/NammaKural) | Yes | 25 | 7,531 |
| [thimmegowda8571-hue/khata-voice](https://github.com/thimmegowda8571-hue/khata-voice) | Yes | 5 | 324 |
| [thisisvarunteja/bolkaam](https://github.com/thisisvarunteja/bolkaam) | Yes | 2 | 561 |
| [U-Gaurav187/GullaVoice](https://github.com/U-Gaurav187/GullaVoice) | Yes | 42 | 8,314 |
| [U-Gaurav187/U-Gaurav187](https://github.com/U-Gaurav187/U-Gaurav187) | Yes | 0 | 0 |
| [utsavpathak222-beep/bol-pay](https://github.com/utsavpathak222-beep/bol-pay) | Yes | 34 | 4,668 |
| [vaishali-rgb/VoiceLedger-AI](https://github.com/vaishali-rgb/VoiceLedger-AI) | Yes | 7 | 716 |
| [Viditp25/YojanaSetu](https://github.com/Viditp25/YojanaSetu) | Yes | 9 | 1,958 |
| [VigneshKumar2711/VoiceSaathi](https://github.com/VigneshKumar2711/VoiceSaathi) | Unclear or unrelated | 0 | 0 |
| [vikassharma270907-alt/wisprflow-india-challenge](https://github.com/vikassharma270907-alt/wisprflow-india-challenge) | Unclear or unrelated | 196 | 57,145 |
| [vj-io/bolo-line](https://github.com/vj-io/bolo-line) | Yes | 34 | 2,944 |
| [vkk28/munshi-desk](https://github.com/vkk28/munshi-desk) | Yes | 54 | 3,683 |
| [yelurusrinu/voxera-pathshala](https://github.com/yelurusrinu/voxera-pathshala) | Yes | 125 | 17,535 |
| [yogeshchoudhary555/vyaparai-wispr](https://github.com/yogeshchoudhary555/vyaparai-wispr) | Yes | 3 | 589 |

## Additional repositories mentioning the event

| Public GitHub repository | Files | Lines |
| --- | ---: | ---: |
| [aaloksinhparmar25-ctrl/scam-check-offline](https://github.com/aaloksinhparmar25-ctrl/scam-check-offline) | 6 | 3,491 |
| [aarnavpi8/Wispr-Galla](https://github.com/aarnavpi8/Wispr-Galla) | 89 | 10,391 |
| [abhixcore/NyayaVani-](https://github.com/abhixcore/NyayaVani-) | 22 | 2,592 |
| [ag2631897-arch/asha-awaaz](https://github.com/ag2631897-arch/asha-awaaz) | 62 | 13,033 |
| [ajmalv-datamate/laravelvoicecare](https://github.com/ajmalv-datamate/laravelvoicecare) | 65 | 5,923 |
| [Ankith-m1006/mahiti-voice](https://github.com/Ankith-m1006/mahiti-voice) | 27 | 3,465 |
| [anshaiml369/proofline](https://github.com/anshaiml369/proofline) | 12 | 2,523 |
| [anushkayadav0901/WFHack](https://github.com/anushkayadav0901/WFHack) | 175 | 45,657 |
| [Ashwin-SH/vox-voice-rider](https://github.com/Ashwin-SH/vox-voice-rider) | 10 | 288 |
| [AwesomeWiz/BolHaq](https://github.com/AwesomeWiz/BolHaq) | 31 | 2,812 |
| [ayushss5/INFEREX_ASHA](https://github.com/ayushss5/INFEREX_ASHA) | 158 | 10,339 |
| [bhattasubash/bhattasubash](https://github.com/bhattasubash/bhattasubash) | 0 | 0 |
| [bhavyasharma2/hisaab](https://github.com/bhavyasharma2/hisaab) | 15 | 2,629 |
| [blessy0515/Saathi](https://github.com/blessy0515/Saathi) | 10 | 1,231 |
| [Cleo-Vyzen/voicerehab](https://github.com/Cleo-Vyzen/voicerehab) | 9 | 914 |
| [danishasanil/sahaaya](https://github.com/danishasanil/sahaaya) | 38 | 20,456 |
| [devasahithiyan/ezhuthu](https://github.com/devasahithiyan/ezhuthu) | 18 | 2,242 |
| [GAURI-cpu/DawaBol](https://github.com/GAURI-cpu/DawaBol) | 13 | 1,995 |
| [Hari564-tech/swarvidya](https://github.com/Hari564-tech/swarvidya) | 5 | 656 |
| [Hassansyed21/rxease-voice-hackathon](https://github.com/Hassansyed21/rxease-voice-hackathon) | 5 | 109 |
| [imajokin/samjhao](https://github.com/imajokin/samjhao) | 32 | 5,871 |
| [Jeevannnn20/asha-vani](https://github.com/Jeevannnn20/asha-vani) | 42 | 4,692 |
| [jivanreddy402/NagaraVoice-AI](https://github.com/jivanreddy402/NagaraVoice-AI) | 0 | 0 |
| [julurijanu-pixel/matlade-phone](https://github.com/julurijanu-pixel/matlade-phone) | 6 | 526 |
| [Koushikroyal2005/Sakshi-VoiceApp](https://github.com/Koushikroyal2005/Sakshi-VoiceApp) | 92 | 18,627 |
| [Krishsharmaaaaaa/Pakka-Bol](https://github.com/Krishsharmaaaaaa/Pakka-Bol) | 23 | 8,200 |
| [lesteroliver911/bolbahi](https://github.com/lesteroliver911/bolbahi) | 53 | 2,962 |
| [manojkumarabhi0-code/sevavaani](https://github.com/manojkumarabhi0-code/sevavaani) | 5 | 681 |
| [mohdsazidkhan/BoloPadho](https://github.com/mohdsazidkhan/BoloPadho) | 109 | 11,631 |
| [motalib6/bolo-khata](https://github.com/motalib6/bolo-khata) | 0 | 0 |
| [navienpotheri/AI-Study-partner](https://github.com/navienpotheri/AI-Study-partner) | 9 | 2,350 |
| [ojasb3/bolo-job-card](https://github.com/ojasb3/bolo-job-card) | 23 | 4,416 |
| [p4rthh/pakka](https://github.com/p4rthh/pakka) | 46 | 4,224 |
| [PSVedant/labpulse-voice](https://github.com/PSVedant/labpulse-voice) | 17 | 3,932 |
| [RahulBonala/Caretaker](https://github.com/RahulBonala/Caretaker) | 81 | 10,974 |
| [Rahulrachu/BoliGuard](https://github.com/Rahulrachu/BoliGuard) | 14 | 1,123 |
| [rashijaiswal9956-bot/bol-khata](https://github.com/rashijaiswal9956-bot/bol-khata) | 2 | 98 |
| [richikmthakur11-ctrl/plant-it-voice](https://github.com/richikmthakur11-ctrl/plant-it-voice) | 29 | 1,888 |
| [ROHITCRAFTSYT/patra](https://github.com/ROHITCRAFTSYT/patra) | 23 | 3,446 |
| [rsaxena3011/bolke-kaam](https://github.com/rsaxena3011/bolke-kaam) | 0 | 0 |
| [sagar-grv/janawaz](https://github.com/sagar-grv/janawaz) | 0 | 0 |
| [Sai0Nikhil/wapas_](https://github.com/Sai0Nikhil/wapas_) | 253 | 50,310 |
| [sandeep-sakilam/ration-bolo](https://github.com/sandeep-sakilam/ration-bolo) | 85 | 11,378 |
| [Sg3107/Voice-Yojana](https://github.com/Sg3107/Voice-Yojana) | 15 | 4,978 |
| [sheetalgondhali502-star/KaamSathi-AI](https://github.com/sheetalgondhali502-star/KaamSathi-AI) | 90 | 7,365 |
| [shubhsaxena2020/turant](https://github.com/shubhsaxena2020/turant) | 191 | 64,924 |
| [sidharthunni/swasthyavaani](https://github.com/sidharthunni/swasthyavaani) | 28 | 8,333 |
| [silasantosh/galpu-voice-finder](https://github.com/silasantosh/galpu-voice-finder) | 8 | 645 |
| [tunirsaha/scaler-wisprflow-hackathon](https://github.com/tunirsaha/scaler-wisprflow-hackathon) | 0 | 0 |
| [ultronop592/The-Voice-First-Seeing-Eye-Companion-for-the-Visually-Impaired.](https://github.com/ultronop592/The-Voice-First-Seeing-Eye-Companion-for-the-Visually-Impaired.) | 11 | 1,309 |
| [varunb1996/Maag](https://github.com/varunb1996/Maag) | 18 | 4,037 |
| [VineethVadlapalli/dawa-saathi](https://github.com/VineethVadlapalli/dawa-saathi) | 29 | 3,815 |
| [XMahaveer/hunar-se-udyam](https://github.com/XMahaveer/hunar-se-udyam) | 3 | 726 |


## 28 November repository inventory

| Repository | Event mentioned | Files | Lines | Scan note |
| --- | --- | ---: | ---: | --- |
| [0PrashantYadav0/bol-do](https://github.com/0PrashantYadav0/bol-do) | Yes | 15 | 1368 | Archive |
| [1-khanjan/SaySafe](https://github.com/1-khanjan/SaySafe) | Yes | 11 | 2844 | Archive |
| [2505-Labs/OneVoice](https://github.com/2505-Labs/OneVoice) | Yes | 50 | 4828 | Archive |
| [4-thkind/Aushadh](https://github.com/4-thkind/Aushadh) | Yes | 38 | 7622 | Archive |
| [696900/TopperGPT-Final](https://github.com/696900/TopperGPT-Final) | Yes | 144 | 19951 | Archive |
| [aastha-m22/bolo-bhav](https://github.com/aastha-m22/bolo-bhav) | Yes | 12 | 1696 | Archive |
| [ABH1SHEKRAJEEV/autto-workshop-voice-os](https://github.com/ABH1SHEKRAJEEV/autto-workshop-voice-os) | Yes | 34 | 7803 | Archive |
| [abhilashHQ/piecesaathi](https://github.com/abhilashHQ/piecesaathi) | Unclear or unrelated | 70 | 10328 | Public file tree |
| [Abhishekh3007/VoxSeva-Health](https://github.com/Abhishekh3007/VoxSeva-Health) | Yes | 40 | 3767 | Archive |
| [abordage/awesome-mac](https://github.com/abordage/awesome-mac) | Unclear or unrelated | 4 | 2976 | Archive |
| [adamclark64/awesome-stars](https://github.com/adamclark64/awesome-stars) | Unclear or unrelated | 1 | 27 | Archive |
| [adhavanmasscoc-maker/KuralDesk](https://github.com/adhavanmasscoc-maker/KuralDesk) | Yes | 13 | 3858 | Archive |
| [ADI238IND/silai-saathi](https://github.com/ADI238IND/silai-saathi) | Unclear or unrelated | 8 | 393 | Archive |
| [AdiArya05/portfolio](https://github.com/AdiArya05/portfolio) | Unclear or unrelated | 0 | 0 | download size limit |
| [AdityaJare/bolkhata](https://github.com/AdityaJare/bolkhata) | Yes | 12 | 2250 | Archive |
| [adityanimbalkar9699-max/sutra-khata](https://github.com/adityanimbalkar9699-max/sutra-khata) | Yes | 17 | 3381 | Archive |
| [ahmadvahidi/toolbox](https://github.com/ahmadvahidi/toolbox) | Unclear or unrelated | 12 | 2343 | Archive |
| [AHSharan/Bolpen](https://github.com/AHSharan/Bolpen) | Yes | 104 | 12266 | Archive |
| [Akshat-2011/bachat-bol](https://github.com/Akshat-2011/bachat-bol) | Yes | 12 | 1714 | Archive |
| [Akshat-2011/bol-ke-report](https://github.com/Akshat-2011/bol-ke-report) | Yes | 7 | 1297 | Archive |
| [akshaykhapare-208/Bhasha-Setu](https://github.com/akshaykhapare-208/Bhasha-Setu) | Yes | 28 | 5581 | Archive |
| [alexis-morain/saasradar](https://github.com/alexis-morain/saasradar) | Unclear or unrelated | 1 | 98 | Archive |
| [Alok-codes21/panchnama-assist](https://github.com/Alok-codes21/panchnama-assist) | Yes | 12 | 2259 | Archive |
| [alpana02/ruko](https://github.com/alpana02/ruko) | Yes | 0 | 0 | HTTP Error 404: Not Found |
| [amankumar7571/bolsehat](https://github.com/amankumar7571/bolsehat) | Yes | 29 | 5372 | Archive |
| [Amith-paruchuri/ashavaani](https://github.com/Amith-paruchuri/ashavaani) | Yes | 21 | 1752 | Archive |
| [andersonarulrajw-aslp/mellora](https://github.com/andersonarulrajw-aslp/mellora) | Yes | 9 | 1114 | Archive |
| [andrewmcodes/awesome-stars](https://github.com/andrewmcodes/awesome-stars) | Unclear or unrelated | 1 | 27 | Archive |
| [ankith2409-web/scalerXwflow](https://github.com/ankith2409-web/scalerXwflow) | Yes | 83 | 6833 | Archive |
| [anudeep22003/my-stars](https://github.com/anudeep22003/my-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [anushka11p/Samjha--Wispr-x-Scaler-Hackathon](https://github.com/anushka11p/Samjha--Wispr-x-Scaler-Hackathon) | Yes | 41 | 7357 | Archive |
| [AppitStudio/awesome-jev](https://github.com/AppitStudio/awesome-jev) | Unclear or unrelated | 75 | 6964 | Archive |
| [archestack/best-of-ai](https://github.com/archestack/best-of-ai) | Unclear or unrelated | 5 | 171 | Archive |
| [arnav-yadav/dabbadesk](https://github.com/arnav-yadav/dabbadesk) | Yes | 50 | 8188 | Archive |
| [ARUNAGIRINATHAN-K/ai-agent-registry](https://github.com/ARUNAGIRINATHAN-K/ai-agent-registry) | Unclear or unrelated | 55 | 15070 | Archive |
| [ArunKumar-rmkec/sevabol](https://github.com/ArunKumar-rmkec/sevabol) | Yes | 45 | 9120 | Archive |
| [arya123-sudo/sehatvaani](https://github.com/arya123-sudo/sehatvaani) | Yes | 1 | 1727 | Archive |
| [aryan-gupta-dev07/Sugam](https://github.com/aryan-gupta-dev07/Sugam) | Yes | 15 | 1394 | Archive |
| [asankhua/kaambillapp](https://github.com/asankhua/kaambillapp) | Yes | 184 | 59267 | Archive |
| [Asdivyansh/Awesome-ChatGPT-Plugins](https://github.com/Asdivyansh/Awesome-ChatGPT-Plugins) | Unclear or unrelated | 7 | 7803 | Archive |
| [ashilohfaith-debug/hackathons-ive-attended](https://github.com/ashilohfaith-debug/hackathons-ive-attended) | Yes | 0 | 0 | Archive |
| [Ashitataneja/med-aid](https://github.com/Ashitataneja/med-aid) | Yes | 19 | 2766 | Archive |
| [awesomeopen/awesome-open](https://github.com/awesomeopen/awesome-open) | Unclear or unrelated | 0 | 0 | download size limit |
| [Ayush-web28/Fasal-Saathi](https://github.com/Ayush-web28/Fasal-Saathi) | Yes | 38 | 3224 | Archive |
| [Bhanu26032/VaaniSetuAI](https://github.com/Bhanu26032/VaaniSetuAI) | Yes | 98 | 10988 | Archive |
| [bharanikm211093/vazhikaatti](https://github.com/bharanikm211093/vazhikaatti) | Yes | 0 | 0 | Archive |
| [bhaveshUp2010/classsathi](https://github.com/bhaveshUp2010/classsathi) | Yes | 27 | 1599 | Archive |
| [BhuviGee/Saathi](https://github.com/BhuviGee/Saathi) | Yes | 19 | 6110 | Archive |
| [BollareddyPranoyRaj/nyayavaani](https://github.com/BollareddyPranoyRaj/nyayavaani) | Yes | 15 | 4152 | Archive |
| [byst4nder/starList](https://github.com/byst4nder/starList) | Unclear or unrelated | 2 | 165 | Archive |
| [chaitany851P/Latverian-Army---scaler-X-wisprflow-](https://github.com/chaitany851P/Latverian-Army---scaler-X-wisprflow-) | Yes | 58 | 4777 | Archive |
| [chandan1005/vanisetu](https://github.com/chandan1005/vanisetu) | Yes | 32 | 2221 | Archive |
| [charan-rathore/charan-rathore](https://github.com/charan-rathore/charan-rathore) | Unclear or unrelated | 2 | 39 | Archive |
| [Charushi06/Bolkar](https://github.com/Charushi06/Bolkar) | Yes | 57 | 7517 | Archive |
| [chethangowda-web/HiSab](https://github.com/chethangowda-web/HiSab) | Unclear or unrelated | 90 | 9473 | Archive |
| [chrislincoln-ctrl/Mazdoori-Saathi](https://github.com/chrislincoln-ctrl/Mazdoori-Saathi) | Yes | 34 | 10070 | Archive |
| [ckagerer/awesome-stars](https://github.com/ckagerer/awesome-stars) | Unclear or unrelated | 2 | 39 | Archive |
| [Clpravallika/Voice-Zenith](https://github.com/Clpravallika/Voice-Zenith) | Yes | 3 | 2027 | Archive |
| [conq-minator/billing](https://github.com/conq-minator/billing) | Yes | 120 | 12863 | Archive |
| [coolbat/awesome-opus-5.5-usecase](https://github.com/coolbat/awesome-opus-5.5-usecase) | Unclear or unrelated | 1 | 8890 | Archive |
| [cursorkey/my-starred](https://github.com/cursorkey/my-starred) | Unclear or unrelated | 1 | 33 | Archive |
| [dasalazarr/rawi](https://github.com/dasalazarr/rawi) | Unclear or unrelated | 23 | 1631 | Archive |
| [Deepak-k21/Bolo_Register](https://github.com/Deepak-k21/Bolo_Register) | Yes | 28 | 3065 | Archive |
| [didigamnithin/cue-voice-handoff](https://github.com/didigamnithin/cue-voice-handoff) | Yes | 6 | 197 | Archive |
| [divyaa30/paisa-aaya](https://github.com/divyaa30/paisa-aaya) | Yes | 18 | 1983 | Archive |
| [DIVYANSH-GARG28/MandiOS](https://github.com/DIVYANSH-GARG28/MandiOS) | Unclear or unrelated | 60 | 8816 | Archive |
| [Divyanshgupta2580/Mandi-OS-Temp](https://github.com/Divyanshgupta2580/Mandi-OS-Temp) | Unclear or unrelated | 60 | 8816 | Archive |
| [Divyashree4757/awaaz](https://github.com/Divyashree4757/awaaz) | Yes | 19 | 4191 | Archive |
| [dogokit/dogokit-akita](https://github.com/dogokit/dogokit-akita) | Unclear or unrelated | 20 | 2837 | Archive |
| [dotiful/starred](https://github.com/dotiful/starred) | Unclear or unrelated | 1 | 25 | Archive |
| [Duke2nuke/haqbol](https://github.com/Duke2nuke/haqbol) | Yes | 10 | 2926 | Archive |
| [eAK-47/VaniErp](https://github.com/eAK-47/VaniErp) | Unclear or unrelated | 18 | 1695 | Archive |
| [ekupekuAI/pakki-zubaan](https://github.com/ekupekuAI/pakki-zubaan) | Yes | 26 | 2540 | Archive |
| [enhansome/enhansome-astronomy](https://github.com/enhansome/enhansome-astronomy) | Unclear or unrelated | 1 | 16 | Archive |
| [enhansome/enhansome-generative-ai](https://github.com/enhansome/enhansome-generative-ai) | Unclear or unrelated | 1 | 16 | Archive |
| [enhansome/enhansome-swift-macos-apps](https://github.com/enhansome/enhansome-swift-macos-apps) | Unclear or unrelated | 1 | 16 | Archive |
| [fire17/awesome-stars](https://github.com/fire17/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [FormaMindPro/vibeforma](https://github.com/FormaMindPro/vibeforma) | Unclear or unrelated | 144 | 46867 | Archive |
| [gaganraip29/Inkless](https://github.com/gaganraip29/Inkless) | Yes | 37 | 3767 | Archive |
| [gaganraip29/mem-echo](https://github.com/gaganraip29/mem-echo) | Yes | 41 | 9110 | Archive |
| [GajjelaVasudev/worker-grievance-case-wallet](https://github.com/GajjelaVasudev/worker-grievance-case-wallet) | Yes | 63 | 8806 | Archive |
| [Ganesh-0509/bolikhata-app](https://github.com/Ganesh-0509/bolikhata-app) | Yes | 21 | 2574 | Archive |
| [gaurabsaha575/sahayak](https://github.com/gaurabsaha575/sahayak) | Yes | 65 | 11299 | Archive |
| [Gaurav1-4/Gaurav1-4](https://github.com/Gaurav1-4/Gaurav1-4) | Unclear or unrelated | 0 | 0 | download size limit |
| [gd23456/gd23456](https://github.com/gd23456/gd23456) | Yes | 0 | 0 | Archive |
| [gd23456/solaris](https://github.com/gd23456/solaris) | Yes | 0 | 0 | Archive |
| [gellajayaramakrishna/mazdoori-diary](https://github.com/gellajayaramakrishna/mazdoori-diary) | Yes | 42 | 7606 | Archive |
| [GhiyadShreya/Jansaathi](https://github.com/GhiyadShreya/Jansaathi) | Unclear or unrelated | 67 | 6967 | Archive |
| [gigglegridai/awaaz-kavach](https://github.com/gigglegridai/awaaz-kavach) | Yes | 22 | 2799 | Archive |
| [gpahal/dotfiles](https://github.com/gpahal/dotfiles) | Unclear or unrelated | 273 | 40707 | Archive |
| [gududege/star-repository](https://github.com/gududege/star-repository) | Unclear or unrelated | 4 | 10292 | Archive |
| [gunapraveen1-lang/voiceledger](https://github.com/gunapraveen1-lang/voiceledger) | Yes | 31 | 2706 | Archive |
| [gurusai-debug/Mouth-](https://github.com/gurusai-debug/Mouth-) | Yes | 1 | 677 | Archive |
| [hal9ooo/GangioKeet](https://github.com/hal9ooo/GangioKeet) | Unclear or unrelated | 245 | 31077 | Archive |
| [haribenaya/MakkalVoice-](https://github.com/haribenaya/MakkalVoice-) | Yes | 48 | 24312 | Archive |
| [haripragash507-hash/KuralCivic](https://github.com/haripragash507-hash/KuralCivic) | Yes | 22 | 1119 | Archive |
| [Haris87-star/SvaraPrana-Scaler-2026](https://github.com/Haris87-star/SvaraPrana-Scaler-2026) | Yes | 83 | 37176 | Archive |
| [harsh-18/Sanket](https://github.com/harsh-18/Sanket) | Yes | 23 | 3646 | Archive |
| [harshiljain2911/samjho-dawa](https://github.com/harshiljain2911/samjho-dawa) | Yes | 49 | 4407 | Archive |
| [Harshini1603/Adhikar-vani](https://github.com/Harshini1603/Adhikar-vani) | Yes | 12 | 2988 | Archive |
| [harshkawatra11/SwasthyaGrid-HealthTech](https://github.com/harshkawatra11/SwasthyaGrid-HealthTech) | Yes | 510 | 63083 | Archive |
| [Hashir4m4/NagarVaani](https://github.com/Hashir4m4/NagarVaani) | Yes | 40 | 4142 | Archive |
| [herberttn/promissing](https://github.com/herberttn/promissing) | Unclear or unrelated | 1 | 21 | Archive |
| [HiMaN108/supplier-chaser](https://github.com/HiMaN108/supplier-chaser) | Yes | 24 | 1331 | Archive |
| [himanshuafmc/sunao](https://github.com/himanshuafmc/sunao) | Yes | 21 | 4629 | Archive |
| [hk4crprasad/JanaSathi](https://github.com/hk4crprasad/JanaSathi) | Yes | 70 | 6218 | Archive |
| [Hrishvith/scam_sentinel](https://github.com/Hrishvith/scam_sentinel) | Yes | 117 | 14849 | Archive |
| [HRUTHIK-REDDY-ALLAM/wispr-hackathon](https://github.com/HRUTHIK-REDDY-ALLAM/wispr-hackathon) | Unclear or unrelated | 11 | 2246 | Archive |
| [iammnandhaofkingsland/bos](https://github.com/iammnandhaofkingsland/bos) | Yes | 288 | 67700 | Archive |
| [iAnmolAgarwal/tapetalk](https://github.com/iAnmolAgarwal/tapetalk) | Yes | 41 | 9093 | Archive |
| [imVVerma/Mochi_Desktop_Pet](https://github.com/imVVerma/Mochi_Desktop_Pet) | Unclear or unrelated | 62 | 8991 | Archive |
| [ishaanzee/gaze-with-airpods](https://github.com/ishaanzee/gaze-with-airpods) | Unclear or unrelated | 22 | 4060 | Archive |
| [iterate/mac-app](https://github.com/iterate/mac-app) | Unclear or unrelated | 251 | 50531 | Archive |
| [Jakmaroli/Bol-Didi](https://github.com/Jakmaroli/Bol-Didi) | Yes | 10 | 2737 | Archive |
| [jasmin-shay/SakhiVoice](https://github.com/jasmin-shay/SakhiVoice) | Yes | 16 | 712 | Archive |
| [jassu-Workspace/bolo-tutor](https://github.com/jassu-Workspace/bolo-tutor) | Yes | 61 | 5446 | Archive |
| [Jaswanthyeddula/challan-mitra](https://github.com/Jaswanthyeddula/challan-mitra) | Yes | 11 | 3804 | Archive |
| [JayaPrakash-Raavi/tailorhelp](https://github.com/JayaPrakash-Raavi/tailorhelp) | Yes | 21 | 9764 | Archive |
| [Jaydatt-D/tareekh](https://github.com/Jaydatt-D/tareekh) | Yes | 41 | 4036 | Archive |
| [jayish233/Shikayat](https://github.com/jayish233/Shikayat) | Yes | 101 | 8817 | Archive |
| [jaywcjlove/awesome-swift-macos-apps](https://github.com/jaywcjlove/awesome-swift-macos-apps) | Unclear or unrelated | 4 | 108 | Archive |
| [jensbodal/awesome-stars](https://github.com/jensbodal/awesome-stars) | Unclear or unrelated | 1 | 77 | Archive |
| [jerrickg456/Voice-Sathi](https://github.com/jerrickg456/Voice-Sathi) | Yes | 110 | 16136 | Archive |
| [julianfbeck/github-stars](https://github.com/julianfbeck/github-stars) | Unclear or unrelated | 1 | 27 | Archive |
| [jxzzlfh/awesome-stars](https://github.com/jxzzlfh/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [kamajik67/bolo-parivar](https://github.com/kamajik67/bolo-parivar) | Yes | 3 | 1321 | Archive |
| [kansalshivam/parchi](https://github.com/kansalshivam/parchi) | Yes | 80 | 7061 | Archive |
| [kapil31jangid/satark-voice-shield](https://github.com/kapil31jangid/satark-voice-shield) | Yes | 25 | 4175 | Archive |
| [KartheekAlapati/sparsha-computational-lab](https://github.com/KartheekAlapati/sparsha-computational-lab) | Yes | 33 | 6112 | Archive |
| [Karunasagar12/naadi](https://github.com/Karunasagar12/naadi) | Yes | 68 | 9315 | Archive |
| [kashinadhnair95978-netizen/SwasthyaVaani](https://github.com/kashinadhnair95978-netizen/SwasthyaVaani) | Yes | 22 | 9611 | Archive |
| [khashyap0803/Apni_Awaaz](https://github.com/khashyap0803/Apni_Awaaz) | Yes | 52 | 7654 | Archive |
| [KiarashS/awesome-macOS-applications](https://github.com/KiarashS/awesome-macOS-applications) | Unclear or unrelated | 12 | 19153 | Archive |
| [kikikeeru/VoxMemory](https://github.com/kikikeeru/VoxMemory) | Yes | 3 | 1026 | Archive |
| [kirantejaposani-glitch/MItra](https://github.com/kirantejaposani-glitch/MItra) | Yes | 36 | 4365 | Archive |
| [kpatdev/starred](https://github.com/kpatdev/starred) | Unclear or unrelated | 1 | 33 | Archive |
| [KrishJain4234/TradeFlow](https://github.com/KrishJain4234/TradeFlow) | Unclear or unrelated | 68 | 7350 | Archive |
| [KRNL-Studio/clipbubble](https://github.com/KRNL-Studio/clipbubble) | Unclear or unrelated | 133 | 44652 | Archive |
| [kunalkumar-dev5/sehat-saathi](https://github.com/kunalkumar-dev5/sehat-saathi) | Yes | 8 | 814 | Archive |
| [kusalar/FormSaathi](https://github.com/kusalar/FormSaathi) | Unclear or unrelated | 79 | 17177 | Archive |
| [kushal-punem/vaaniconnect](https://github.com/kushal-punem/vaaniconnect) | Yes | 30 | 1371 | Archive |
| [kushal-sinha/bol-order](https://github.com/kushal-sinha/bol-order) | Yes | 25 | 3837 | Archive |
| [kushal1326/CURRENTLY](https://github.com/kushal1326/CURRENTLY) | Yes | 25 | 1550 | Archive |
| [KushKK29/Bol-Khata](https://github.com/KushKK29/Bol-Khata) | Yes | 24 | 4208 | Archive |
| [Likithaa057/ShramSetu](https://github.com/Likithaa057/ShramSetu) | Yes | 62 | 8194 | Archive |
| [litheshpa80/wispr-flow](https://github.com/litheshpa80/wispr-flow) | Yes | 44 | 8290 | Archive |
| [madaanmayank/rail-saathi](https://github.com/madaanmayank/rail-saathi) | Yes | 47 | 8298 | Archive |
| [mangeshraut712/bolsalon](https://github.com/mangeshraut712/bolsalon) | Yes | 13 | 934 | Archive |
| [manojsambana443/galla-vani](https://github.com/manojsambana443/galla-vani) | Yes | 12 | 2359 | Archive |
| [MatrixZockt/wisprflow-linux](https://github.com/MatrixZockt/wisprflow-linux) | Unclear or unrelated | 38 | 15839 | Archive |
| [me-abhinav-1001/Kavach](https://github.com/me-abhinav-1001/Kavach) | Yes | 69 | 10958 | Archive |
| [mehul-bhirud/bolparchi](https://github.com/mehul-bhirud/bolparchi) | Yes | 41 | 6171 | Archive |
| [MELTzx/wispr-flow-linux-cleanroom](https://github.com/MELTzx/wispr-flow-linux-cleanroom) | Unclear or unrelated | 40 | 9715 | Archive |
| [Melvin0070/samjha](https://github.com/Melvin0070/samjha) | Yes | 88 | 11288 | Archive |
| [MinalKanth/MinalKanth](https://github.com/MinalKanth/MinalKanth) | Unclear or unrelated | 4 | 158 | Archive |
| [missuo/awesome-stars](https://github.com/missuo/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [Mohsin5253/jobpilot](https://github.com/Mohsin5253/jobpilot) | Unclear or unrelated | 493 | 69951 | Archive |
| [mpreddy25/awaaz-kavach](https://github.com/mpreddy25/awaaz-kavach) | Yes | 23 | 2847 | Archive |
| [MrDoondi/wisperXscaler](https://github.com/MrDoondi/wisperXscaler) | Yes | 68 | 6815 | Archive |
| [mRs-/Black-Friday-Deals](https://github.com/mRs-/Black-Friday-Deals) | Unclear or unrelated | 1095 | 14435 | Archive |
| [mrshubhamjha/munim](https://github.com/mrshubhamjha/munim) | Yes | 74 | 6571 | Archive |
| [muhib-karim/humming-keyboard](https://github.com/muhib-karim/humming-keyboard) | Unclear or unrelated | 879 | 151416 | Archive |
| [mummy-ka-saathi/mummy-ka-saathi](https://github.com/mummy-ka-saathi/mummy-ka-saathi) | Yes | 6 | 804 | Archive |
| [mustbeperfect/definitive-opensource](https://github.com/mustbeperfect/definitive-opensource) | Unclear or unrelated | 67 | 33625 | Archive |
| [N-Shashank-reddy/onevoice](https://github.com/N-Shashank-reddy/onevoice) | Yes | 96 | 4946 | Archive |
| [nagesh-code1/bol-ke-order](https://github.com/nagesh-code1/bol-ke-order) | Yes | 31 | 5218 | Archive |
| [NAMANSAINI62/VectoCore](https://github.com/NAMANSAINI62/VectoCore) | Unclear or unrelated | 177 | 27800 | Archive |
| [narasimmavarman429-lang/kural-vazhi](https://github.com/narasimmavarman429-lang/kural-vazhi) | Yes | 6 | 641 | Archive |
| [Neelesh-Agrawal/awaaz-pariksha](https://github.com/Neelesh-Agrawal/awaaz-pariksha) | Yes | 28 | 7973 | Archive |
| [neevmodh/tally](https://github.com/neevmodh/tally) | Yes | 19 | 1432 | Archive |
| [nikki202103/WardTalk](https://github.com/nikki202103/WardTalk) | Yes | 16 | 851 | Archive |
| [Nikshithnayak/PS-2-SENTINEL](https://github.com/Nikshithnayak/PS-2-SENTINEL) | Unclear or unrelated | 201 | 37002 | Archive |
| [nishantgawderya1/haqbol](https://github.com/nishantgawderya1/haqbol) | Yes | 19 | 5125 | Archive |
| [NISHKARSH-GUP/swarlekh](https://github.com/NISHKARSH-GUP/swarlekh) | Yes | 154 | 8525 | Archive |
| [Nithish81/bolo-hisaab](https://github.com/Nithish81/bolo-hisaab) | Yes | 19 | 3684 | Archive |
| [nitish3128/real_project](https://github.com/nitish3128/real_project) | Unclear or unrelated | 2 | 376 | Archive |
| [nmiheer715-hue/lakshan](https://github.com/nmiheer715-hue/lakshan) | Yes | 38 | 6246 | Archive |
| [nnosal/my-awesome-stars](https://github.com/nnosal/my-awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [notrealsuryansh/smartkhata](https://github.com/notrealsuryansh/smartkhata) | Yes | 104 | 33378 | Archive |
| [nowork-studio/awesome-ai-startups](https://github.com/nowork-studio/awesome-ai-startups) | Unclear or unrelated | 0 | 0 | Archive |
| [Odinhunter/voice-health-card](https://github.com/Odinhunter/voice-health-card) | Yes | 22 | 625 | Archive |
| [officialinnerempire-afk/jan-awaaz](https://github.com/officialinnerempire-afk/jan-awaaz) | Yes | 7 | 745 | Archive |
| [omxdigital22/Wispr-Hackathon](https://github.com/omxdigital22/Wispr-Hackathon) | Yes | 42 | 5647 | Archive |
| [palfalgun/dawa-li](https://github.com/palfalgun/dawa-li) | Yes | 42 | 4104 | Archive |
| [pansariabhijay-source/haazri](https://github.com/pansariabhijay-source/haazri) | Yes | 35 | 5653 | Archive |
| [Pardhu89068/swasthyavaani](https://github.com/Pardhu89068/swasthyavaani) | Yes | 3 | 743 | Archive |
| [pasumarthishyam/KiranaTalk](https://github.com/pasumarthishyam/KiranaTalk) | Yes | 236 | 30269 | Archive |
| [piyush0213/bol-register](https://github.com/piyush0213/bol-register) | Yes | 12 | 1589 | Archive |
| [PKSMR/autocore](https://github.com/PKSMR/autocore) | Yes | 149 | 32745 | Archive |
| [Poochi2011/haal-chaal](https://github.com/Poochi2011/haal-chaal) | Yes | 42 | 3685 | Archive |
| [prabhu-shan/ClinicAI](https://github.com/prabhu-shan/ClinicAI) | Yes | 40 | 5630 | Archive |
| [pramodkumar0604/CareVoice-AI-Healthcare-System](https://github.com/pramodkumar0604/CareVoice-AI-Healthcare-System) | Yes | 19 | 965 | Archive |
| [Pranav-Chaudhari07/voice-sahayak-for-scaler](https://github.com/Pranav-Chaudhari07/voice-sahayak-for-scaler) | Yes | 8 | 2742 | Archive |
| [Pranay207/dhvani-vyapar](https://github.com/Pranay207/dhvani-vyapar) | Yes | 13 | 2111 | Archive |
| [Prasannaverse13/kanakkupillai](https://github.com/Prasannaverse13/kanakkupillai) | Yes | 24 | 4594 | Archive |
| [prathameshcodes03/AwaazCare](https://github.com/prathameshcodes03/AwaazCare) | Yes | 0 | 0 | Archive |
| [Prince-Rajput13/HearMyReport](https://github.com/Prince-Rajput13/HearMyReport) | Yes | 66 | 13157 | Archive |
| [psp2535/Scaler_wisprflow](https://github.com/psp2535/Scaler_wisprflow) | Yes | 152 | 42344 | Archive |
| [radiant18/swar](https://github.com/radiant18/swar) | Yes | 33 | 2364 | Archive |
| [Rahulgupta02/voiceledger](https://github.com/Rahulgupta02/voiceledger) | Yes | 32 | 2395 | Archive |
| [RahulKumarBaldia/reading-aloud](https://github.com/RahulKumarBaldia/reading-aloud) | Yes | 8 | 533 | Archive |
| [Ramanathans2/BOLI-Scaler-x-WisprFlow](https://github.com/Ramanathans2/BOLI-Scaler-x-WisprFlow) | Yes | 26 | 5740 | Archive |
| [refinism-B/Awesome-Black-Friday-2026-zh](https://github.com/refinism-B/Awesome-Black-Friday-2026-zh) | Unclear or unrelated | 5 | 1456 | Archive |
| [revanth-ainl/BidByVoice](https://github.com/revanth-ainl/BidByVoice) | Yes | 90 | 16958 | Archive |
| [revanthreddykonda777-source/krishi-vaani](https://github.com/revanthreddykonda777-source/krishi-vaani) | Yes | 34 | 7613 | Archive |
| [RHarshith2005/donote](https://github.com/RHarshith2005/donote) | Yes | 70 | 8720 | Archive |
| [rikhiltaneja/scaler-hackathon](https://github.com/rikhiltaneja/scaler-hackathon) | Yes | 32 | 1788 | Archive |
| [rishichitnis007/my-starred_repos](https://github.com/rishichitnis007/my-starred_repos) | Unclear or unrelated | 1 | 33 | Archive |
| [Rishiii57/Wispr-hackathon](https://github.com/Rishiii57/Wispr-hackathon) | Yes | 308 | 39547 | Public file tree |
| [riyaraj-web/BolKhata_ScalerWisprflowChallenge](https://github.com/riyaraj-web/BolKhata_ScalerWisprflowChallenge) | Yes | 3 | 249 | Archive |
| [rm934022-bit/NammaRoute](https://github.com/rm934022-bit/NammaRoute) | Yes | 39 | 5167 | Archive |
| [robinbraemer/awesome](https://github.com/robinbraemer/awesome) | Unclear or unrelated | 1 | 38 | Archive |
| [ROHITCRAFTSYT/Rohitcraftsyt](https://github.com/ROHITCRAFTSYT/Rohitcraftsyt) | Yes | 4 | 472 | Archive |
| [rona346/KisanVoiceSaathi](https://github.com/rona346/KisanVoiceSaathi) | Yes | 24 | 2652 | Archive |
| [ronak13-starts/naap-bolo](https://github.com/ronak13-starts/naap-bolo) | Yes | 30 | 3348 | Archive |
| [RONAKDHOLARIYA/BoliSetu-The-Incredible-Indic-Salesman](https://github.com/RONAKDHOLARIYA/BoliSetu-The-Incredible-Indic-Salesman) | Yes | 35 | 5032 | Archive |
| [Roopasree-3101/Doom-VoiceScheme](https://github.com/Roopasree-3101/Doom-VoiceScheme) | Yes | 18 | 2507 | Archive |
| [Roshan-859/dukaan-dost](https://github.com/Roshan-859/dukaan-dost) | Yes | 13 | 671 | Archive |
| [RoyaleAce/Risa_labs](https://github.com/RoyaleAce/Risa_labs) | Unclear or unrelated | 83 | 14201 | Archive |
| [Rudransh-03/hajri-call](https://github.com/Rudransh-03/hajri-call) | Yes | 177 | 23591 | Archive |
| [RuthiKode/kirana-khata](https://github.com/RuthiKode/kirana-khata) | Yes | 19 | 1953 | Archive |
| [RuthvikKarne/-Aawaaz-e-Ration](https://github.com/RuthvikKarne/-Aawaaz-e-Ration) | Yes | 8 | 1347 | Archive |
| [ryankanno/my-awesome-stars](https://github.com/ryankanno/my-awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [Sachanh/gymsaathi](https://github.com/Sachanh/gymsaathi) | Yes | 22 | 2100 | Archive |
| [saferthanroz-design/dukaan-voice-ai](https://github.com/saferthanroz-design/dukaan-voice-ai) | Yes | 2 | 13 | Archive |
| [sagarrathi16/setu](https://github.com/sagarrathi16/setu) | Yes | 40 | 7668 | Archive |
| [saibhargava2552008/MargaFlow](https://github.com/saibhargava2552008/MargaFlow) | Yes | 27 | 8643 | Archive |
| [saikrishnagopalveluri/kalasetu-vaani](https://github.com/saikrishnagopalveluri/kalasetu-vaani) | Yes | 13 | 771 | Archive |
| [sairohitvilluri/Bolobite](https://github.com/sairohitvilluri/Bolobite) | Yes | 7 | 1007 | Archive |
| [SaiSk-9999/bharat-doctor](https://github.com/SaiSk-9999/bharat-doctor) | Yes | 64 | 14264 | Archive |
| [Sajalmadan09/notetaker](https://github.com/Sajalmadan09/notetaker) | Unclear or unrelated | 67 | 8546 | Archive |
| [Sajidhussain19/sarkari-saathi](https://github.com/Sajidhussain19/sarkari-saathi) | Yes | 24 | 2866 | Archive |
| [saketanand200911/vaani-flow](https://github.com/saketanand200911/vaani-flow) | Yes | 52 | 8476 | Archive |
| [sameer-sde/sarkari-saathi](https://github.com/sameer-sde/sarkari-saathi) | Yes | 17 | 4221 | Archive |
| [samenthamassey127-hue/valence](https://github.com/samenthamassey127-hue/valence) | Yes | 11 | 2309 | Archive |
| [SAMMETAMEGHASHYAM/voxproof](https://github.com/SAMMETAMEGHASHYAM/voxproof) | Yes | 19 | 3870 | Archive |
| [sanketny8/ai-daily-digest](https://github.com/sanketny8/ai-daily-digest) | Unclear or unrelated | 4 | 2102 | Archive |
| [sarthakguptatech7/naap-voice-fitting-book](https://github.com/sarthakguptatech7/naap-voice-fitting-book) | Yes | 14 | 2135 | Archive |
| [SarthakRoy-1/LoanSathi](https://github.com/SarthakRoy-1/LoanSathi) | Yes | 41 | 6322 | Archive |
| [Satwik-kalamati/JANAVAANI](https://github.com/Satwik-kalamati/JANAVAANI) | Yes | 28 | 9595 | Archive |
| [Satyenderparihar/Satyenderparihar](https://github.com/Satyenderparihar/Satyenderparihar) | Unclear or unrelated | 5 | 1131 | Archive |
| [saurabhav88/EnviousWispr](https://github.com/saurabhav88/EnviousWispr) | Unclear or unrelated | 0 | 0 | download size limit |
| [SaurabhTiwari0108/Scaler-hackthon-asha-vaani](https://github.com/SaurabhTiwari0108/Scaler-hackthon-asha-vaani) | Unclear or unrelated | 37 | 3414 | Archive |
| [SCARPxVeNOM/doodh](https://github.com/SCARPxVeNOM/doodh) | Unclear or unrelated | 53 | 6679 | Archive |
| [shaardul-18/Mudra](https://github.com/shaardul-18/Mudra) | Unclear or unrelated | 176 | 30298 | Archive |
| [shelken/awesome-stars](https://github.com/shelken/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [shen947/bolo-khata](https://github.com/shen947/bolo-khata) | Yes | 24 | 3913 | Archive |
| [shivashankarb2006/VoiceCampus](https://github.com/shivashankarb2006/VoiceCampus) | Unclear or unrelated | 10 | 5424 | Archive |
| [shivrajawat28/curagennie-healthcare](https://github.com/shivrajawat28/curagennie-healthcare) | Yes | 65 | 8207 | Archive |
| [Shreyank108/bas-bolo](https://github.com/Shreyank108/bas-bolo) | Yes | 11 | 2179 | Archive |
| [shreyanshdabest-lgtm/bolkhata-voice-ledger](https://github.com/shreyanshdabest-lgtm/bolkhata-voice-ledger) | Yes | 16 | 2252 | Archive |
| [Shreyash-Riushka/Risa_labs](https://github.com/Shreyash-Riushka/Risa_labs) | Unclear or unrelated | 83 | 14201 | Archive |
| [Siddharth8445/Aawazsetu](https://github.com/Siddharth8445/Aawazsetu) | Yes | 37 | 4188 | Archive |
| [silent-knight19/Ruko](https://github.com/silent-knight19/Ruko) | Yes | 64 | 7232 | Archive |
| [sivaratrisrinivas/ChitChat](https://github.com/sivaratrisrinivas/ChitChat) | Yes | 40 | 3115 | Archive |
| [skypank-coder/bolta-khata](https://github.com/skypank-coder/bolta-khata) | Yes | 66 | 8021 | Archive |
| [snehithkumar18/agent-bharath](https://github.com/snehithkumar18/agent-bharath) | Yes | 22 | 4327 | Archive |
| [Somesh04-tech/munim-ji](https://github.com/Somesh04-tech/munim-ji) | Yes | 9 | 1748 | Archive |
| [somuai/dukaanflow](https://github.com/somuai/dukaanflow) | Unclear or unrelated | 124 | 17670 | Archive |
| [sonitanay23/samooh-khata](https://github.com/sonitanay23/samooh-khata) | Yes | 12 | 2240 | Archive |
| [soumitpathak/VoiceVault](https://github.com/soumitpathak/VoiceVault) | Yes | 30 | 8728 | Archive |
| [Sparticuz/awesome](https://github.com/Sparticuz/awesome) | Unclear or unrelated | 1 | 33 | Archive |
| [SRASHTI2004/khayal](https://github.com/SRASHTI2004/khayal) | Yes | 42 | 6388 | Archive |
| [sreekardacharla-debug/wispr_final](https://github.com/sreekardacharla-debug/wispr_final) | Unclear or unrelated | 18 | 4124 | Archive |
| [srid/awesome-stars](https://github.com/srid/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [srinidhi327/VoiceBuddy-Learn](https://github.com/srinidhi327/VoiceBuddy-Learn) | Yes | 10 | 1418 | Archive |
| [srujanyadav-hyp/Awaaz_kisan](https://github.com/srujanyadav-hyp/Awaaz_kisan) | Yes | 28 | 5437 | Archive |
| [stefanofa/awesome](https://github.com/stefanofa/awesome) | Unclear or unrelated | 2 | 213 | Archive |
| [stenalpjolly/awesome-stars](https://github.com/stenalpjolly/awesome-stars) | Unclear or unrelated | 1 | 38 | Archive |
| [stephenmcconnachie/starred](https://github.com/stephenmcconnachie/starred) | Unclear or unrelated | 1 | 33 | Archive |
| [suhanisingh1004/vaani-flow](https://github.com/suhanisingh1004/vaani-flow) | Yes | 51 | 8142 | Archive |
| [Sumukh-Chowdhary/civic-voice-app](https://github.com/Sumukh-Chowdhary/civic-voice-app) | Yes | 18 | 4148 | Archive |
| [Suneeth13/parchaflow](https://github.com/Suneeth13/parchaflow) | Yes | 11 | 2553 | Archive |
| [sunnyarya0/niva](https://github.com/sunnyarya0/niva) | Yes | 59 | 5141 | Archive |
| [SwadheenMishra/Jigyasa](https://github.com/SwadheenMishra/Jigyasa) | Yes | 30 | 5607 | Archive |
| [swatiicfai/Sutra-Voice-Legal-Navigator](https://github.com/swatiicfai/Sutra-Voice-Legal-Navigator) | Yes | 17 | 3701 | Archive |
| [techmuthal-cloud/NammaVoice](https://github.com/techmuthal-cloud/NammaVoice) | Yes | 105 | 11788 | Archive |
| [technoelogy/asha-awaaz](https://github.com/technoelogy/asha-awaaz) | Yes | 42 | 6196 | Archive |
| [thanvish21/vivamitra](https://github.com/thanvish21/vivamitra) | Yes | 9 | 1180 | Archive |
| [TheHalfMoon/Wispral](https://github.com/TheHalfMoon/Wispral) | Unclear or unrelated | 483 | 188838 | Archive |
| [theskumar/awesome-stars](https://github.com/theskumar/awesome-stars) | Unclear or unrelated | 1 | 33 | Archive |
| [thoughtcook/verified-black-friday](https://github.com/thoughtcook/verified-black-friday) | Unclear or unrelated | 7 | 1952 | Archive |
| [timmattison/tools](https://github.com/timmattison/tools) | Unclear or unrelated | 1133 | 541670 | Archive |
| [trungdq88/Awesome-Black-Friday-Cyber-Monday](https://github.com/trungdq88/Awesome-Black-Friday-Cyber-Monday) | Unclear or unrelated | 0 | 0 | Archive |
| [trupti328/bolkhata](https://github.com/trupti328/bolkhata) | Yes | 24 | 3935 | Archive |
| [vaibhavcodesx/kharcha-paani-web](https://github.com/vaibhavcodesx/kharcha-paani-web) | Yes | 46 | 4099 | Archive |
| [Vaidik-7781/bolisaathi](https://github.com/Vaidik-7781/bolisaathi) | Yes | 73 | 11751 | Archive |
| [vanshcreates/scaler-wispr-hackthon](https://github.com/vanshcreates/scaler-wispr-hackthon) | Yes | 72 | 9642 | Archive |
| [vanshikaaggarwal02/vyapari](https://github.com/vanshikaaggarwal02/vyapari) | Yes | 20 | 1164 | Archive |
| [vardhan-kadali/karyaloop](https://github.com/vardhan-kadali/karyaloop) | Yes | 30 | 6620 | Archive |
| [Varun7816/maata-khata](https://github.com/Varun7816/maata-khata) | Yes | 16 | 3790 | Archive |
| [vedpatil1324-dev/ASHA-Saathi](https://github.com/vedpatil1324-dev/ASHA-Saathi) | Yes | 13 | 3108 | Archive |
| [vgprandomideas/VoiceBridge-Hackathon-](https://github.com/vgprandomideas/VoiceBridge-Hackathon-) | Yes | 11 | 687 | Archive |
| [victorrentea/walkie-talkie](https://github.com/victorrentea/walkie-talkie) | Unclear or unrelated | 544 | 161539 | Archive |
| [viktorbezdek/awesome-github-projects](https://github.com/viktorbezdek/awesome-github-projects) | Unclear or unrelated | 2 | 376 | Archive |
| [VishnuSuhasChinta/khabar](https://github.com/VishnuSuhasChinta/khabar) | Yes | 17 | 2123 | Archive |
| [vittalchandargi2007-sketch/bolkhata](https://github.com/vittalchandargi2007-sketch/bolkhata) | Yes | 3 | 1349 | Archive |
| [VivekGoudAdula/RUKO](https://github.com/VivekGoudAdula/RUKO) | Yes | 378 | 33612 | Archive |
| [vmskonakanchi/cybercrime-portal-demo](https://github.com/vmskonakanchi/cybercrime-portal-demo) | Yes | 45 | 6339 | Archive |
| [vothalvino/vigabss](https://github.com/vothalvino/vigabss) | Unclear or unrelated | 2618 | 642151 | Archive |
| [yangyws/awesome-stars](https://github.com/yangyws/awesome-stars) | Unclear or unrelated | 2 | 739 | Archive |
| [yashdagar/sahayak](https://github.com/yashdagar/sahayak) | Yes | 103 | 8700 | Archive |
| [Yog-1to1-code/Vocl-for-Bharat](https://github.com/Yog-1to1-code/Vocl-for-Bharat) | Yes | 83 | 13674 | Archive |
| [YOSHITH-0312/ZERO_DAY___PROJECT___FOR___SCALER-x-WISPR-FLOW](https://github.com/YOSHITH-0312/ZERO_DAY___PROJECT___FOR___SCALER-x-WISPR-FLOW) | Yes | 15 | 1295 | Archive |
| [ZENSEE1314/Canva-free](https://github.com/ZENSEE1314/Canva-free) | Unclear or unrelated | 62 | 21153 | Archive |
| [Zugzwang-world/tutor-nani-bharat](https://github.com/Zugzwang-world/tutor-nani-bharat) | Yes | 162 | 29205 | Archive |
