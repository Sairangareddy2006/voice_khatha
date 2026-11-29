(function (g) {
  const words = text => new Set(text.split(' '));
  const quantities = new Map();
  const quantitiesFor = (value, text) => {
    for (const word of words(text)) quantities.set(word, value);
  };
  quantitiesFor(1, 'one ek एक ఒక ఒకటి okati');
  quantitiesFor(2, 'two రెండు rendu');
  quantitiesFor(3, 'three teen तीन మూడు moodu');
  quantitiesFor(4, 'four char chaar चार నాలుగు nalugu');
  quantitiesFor(5, 'five paanch पांच पाँच ఐదు aidu');
  quantitiesFor(6, 'six chhe छह ఆరు aaru');
  quantitiesFor(7, 'seven saat सात ఏడు edu');
  quantitiesFor(8, 'eight aath आठ ఎనిమిది enimidi');
  quantitiesFor(9, 'nine nau नौ తొమ్మిది tommidi');
  quantitiesFor(10, 'ten పది padi');
  ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen'].forEach((word, i) => quantities.set(word, i + 11));
  quantitiesFor(15, 'pandrah पंद्रह పదిహేను');
  quantitiesFor(20, 'twenty bees बीस ఇరవై iravai');
  quantitiesFor(25, 'pachis pachchis पच्चीस');
  quantitiesFor(30, 'thirty tees तीस ముప్పై muppai');
  quantitiesFor(40, 'forty chalis chaalis चालीस నలభై nalabhai nalabai');
  quantitiesFor(50, 'fifty pachas pachaas पचास యాభై yabhai yabai yaabhai');
  quantitiesFor(60, 'sixty saath साठ అరవై aravai');
  quantitiesFor(70, 'seventy sattar सत्तर డెబ్బై debbai');
  quantitiesFor(75, 'pachattar पचहत्तर');
  quantitiesFor(80, 'eighty assi अस्सी ఎనభై enabhai');
  quantitiesFor(90, 'ninety nabbe नब्बे తొంభై tombhai');
  quantitiesFor(1.5, 'dedh डेढ़');
  quantitiesFor(2.5, 'dhai ढाई');

  // Native number words commonly returned by Hindi and Telugu speech recognition.
  [
    [11, 'ग्यारह పదకొండు'], [12, 'बारह పన్నెండు'], [13, 'तेरह పదమూడు'],
    [14, 'चौदह పద్నాలుగు పదనాలుగు'], [16, 'सोलह పదహారు'],
    [17, 'सत्रह పదిహేడు'], [18, 'अठारह పద్దెనిమిది'], [19, 'उन्नीस పంతొమ్మిది'],
    [21, 'इक्कीस'], [22, 'बाईस बाइस'], [23, 'तेईस'], [24, 'चौबीस'],
    [26, 'छब्बीस'], [27, 'सत्ताईस'], [28, 'अट्ठाईस'], [29, 'उनतीस'],
    [31, 'इकतीस इकत्तीस'], [32, 'बत्तीस'], [33, 'तैंतीस'], [34, 'चौंतीस'],
    [35, 'पैंतीस'], [36, 'छत्तीस'], [37, 'सैंतीस'], [38, 'अड़तीस अड़तीस'], [39, 'उनतालीस'],
    [41, 'इकतालीस'], [42, 'बयालीस'], [43, 'तैंतालीस'], [44, 'चवालीस चौवालीस'],
    [45, 'पैंतालीस'], [46, 'छियालीस'], [47, 'सैंतालीस'], [48, 'अड़तालीस अड़तालीस'], [49, 'उनचास'],
    [51, 'इक्यावन'], [52, 'बावन'], [53, 'तिरपन'], [54, 'चौवन'], [55, 'पचपन'],
    [56, 'छप्पन'], [57, 'सत्तावन'], [58, 'अट्ठावन'], [59, 'उनसठ'],
    [61, 'इकसठ'], [62, 'बासठ'], [63, 'तिरसठ'], [64, 'चौंसठ'], [65, 'पैंसठ'],
    [66, 'छियासठ'], [67, 'सड़सठ सड़सठ'], [68, 'अड़सठ अड़सठ'], [69, 'उनहत्तर'],
    [71, 'इकहत्तर'], [72, 'बहत्तर'], [73, 'तिहत्तर'], [74, 'चौहत्तर'],
    [76, 'छिहत्तर'], [77, 'सतहत्तर'], [78, 'अठहत्तर'], [79, 'उन्नासी'],
    [81, 'इक्यासी'], [82, 'बयासी'], [83, 'तिरासी'], [84, 'चौरासी'],
    [85, 'पचासी'], [86, 'छियासी'], [87, 'सत्तासी'], [88, 'अट्ठासी'], [89, 'नवासी'],
    [91, 'इक्यानवे'], [92, 'बानवे'], [93, 'तिरानवे'], [94, 'चौरानवे'],
    [95, 'पंचानवे पचानवे'], [96, 'छियानवे'], [97, 'सत्तानवे'], [98, 'अट्ठानवे'], [99, 'निन्यानवे']
  ].forEach(([value, text]) => quantitiesFor(value, text.normalize()));

  const ambiguous = new Map([['do', 2], ['दो', 2], ['das', 10], ['दस', 10]]);
  const fractionModifiers = new Map([
    ['sawa', 0.25], ['sava', 0.25], ['सवा', 0.25],
    ['saadhe', 0.5], ['sadhe', 0.5], ['saade', 0.5], ['साढ़े'.normalize(), 0.5],
    ['paune', -0.25], ['pauney', -0.25], ['पौने', -0.25]
  ]);
  const scales = new Map();
  for (const [value, text] of [
    [100, 'hundred sau सौ వంద వందలు వందల నూట vanda vandalu vandala noota'],
    [1000, 'thousand hazaar hazar हज़ार हजार వేయి వెయ్యి వేలు వేల veyyi velu vela'],
    [100000, 'lakh lakhs लाख లక్ష లక్షలు లక్షల laksha lakshalu'],
    [10000000, 'crore crores करोड़ కోటి కోట్లు కోట్ల koti kotlu']
  ]) {
    for (const word of words(text)) scales.set(word, value);
  }
  // Expand known joined Telugu number words, never arbitrary names.
  const fusedTelugu = new Map();
  for (const [number, forms] of [
    ['ఒకటి','ఒకవంద ఒకవందలు ఒకవందల'],
    ['రెండు','రెండువందలు రెండువందల రెండొందలు రెండొందల'],
    ['మూడు','మూడువందలు మూడువందల మూడొందలు మూడొందల'],
    ['నాలుగు','నాలుగువందలు నాలుగువందల నాలుగొందలు నాలుగొందల'],
    ['ఐదు','ఐదువందలు ఐదువందల ఐదొందలు ఐదొందల'],
    ['ఆరు','ఆరువందలు ఆరువందల ఆరొందలు ఆరొందల'],
    ['ఏడు','ఏడువందలు ఏడువందల ఏడొందలు ఏడొందల'],
    ['ఎనిమిది','ఎనిమిదివందలు ఎనిమిదివందల ఎనిమిదొందలు ఎనిమిదొందల'],
    ['తొమ్మిది','తొమ్మిదివందలు తొమ్మిదివందల తొమ్మిదొందలు తొమ్మిదొందల']
  ]) for (const form of words(forms)) fusedTelugu.set(form,[number,'వంద']);
  for (const number of ['రెండు','మూడు','నాలుగు','ఐదు','ఆరు','ఏడు','ఎనిమిది','తొమ్మిది']) {
    for (const suffix of ['వేలు','వేల']) fusedTelugu.set(number+suffix,[number,'వేలు']);
    for (const suffix of ['లక్షలు','లక్షల']) fusedTelugu.set(number+suffix,[number,'లక్షలు']);
  }
  const conjunctions = words('and और');
  const alternatives = words('or ya या లేదా మరియు');
  const honorifics = words('ji garu గారు जी జీ');
  const currency = words('₹ rupaye rupay rupees rupee rs inr రూపాయలు రూపాయి rupayalu रुपये रुपए रुपया रूपये');
  const undo = words('undo cancel galat thappu radhu రద్దు తప్పు रद्द गलत हटाओ');
  const undoCommands = new Set(['undo', 'undo last entry', 'undo the last entry', 'cancel last entry', 'రద్దు', 'रद्द', 'हटाओ']);
  const negation = words("not no never don't didn't doesn't hasn't haven't isn't wasn't weren't won't wouldn't cannot can't nahi nahin mat नहीं नही मत లేదు ఇవ్వలేదు కట్టలేదు చెల్లించలేదు చెల్లించవద్దు వద్దు కాదు ledu vaddu");
  const uncertain = words('if maybe suppose perhaps might will would shayad अगर शायद ఒకవేళ');
  const payment = words('paid pay payment repay repaid repayment jama diya diye chukaya ichadu icchadu ichindi icharu iccharu kattadu kattaru kattindi జమ ఇచ్చాడు ఇచ్చారు ఇచ్చింది కట్టాడు కట్టారు కట్టింది जमा दिया दिए दिये चुकाया चुकाए चुकाई चुकाईं भुगतान చెల్లించాడు చెల్లించారు చెల్లించింది');
  const balance = words('baaki balance bakaya bakki outstanding kitna entha enta much owe బాకీ ఎంత బ్యాలెన్స్ बाकी बकाया कितना बैलेंस');
  const bakiEnding = words('kitna kitni hai hain entha enta undi');
  const accountGenitive = words('ke के');
  const accountParticle = words('ka me mein का में मे');
  const hindiAccount = words('khate खाते');
  const writeCredit = words('likh likho लिख लिखो');
  const queryEnding = words('batao bataye बताओ बताइए बताएं ఉంది ఉన్నది');
  const returnedMoney = words('wapas vaapas vapas वापस वापिस');
  const returnedAction = words('kiye kiya किए किया किये diya diye दिया दिए दिये');
  const payerMarker = words('ne ने');
  const refundDirection = words('ko को i main maine hum ham humne hamne मैं मैंने मैने हमने हम');
  const teluguRecipient = words('కి కు');
  const teluguCreditWrite = words('రాయి రాయండి');
  const uncertainReturn = words('na naa न ना kya क्या');
  const questionParticle = words('kya क्या కదా కాదా');
  const otherMoneyUnits = words('paise paisa पैसे पैसा పైసలు పైసా usd eur gbp dollar dollars euro euros pound pounds percent percentage');
  const nonToday = words('yesterday tomorrow earlier later kal कल निन्न నిన్న రేపు');
  const directionPrepositions = words('to for from');
  const weekdays = words('monday tuesday wednesday thursday friday saturday sunday सोमवार मंगलवार बुधवार गुरुवार शुक्रवार शनिवार रविवार సోమవారం మంగళవారం బుధవారం గురువారం శుక్రవారం శనివారం ఆదివారం');
  const paymentMethods = words('cash upi card cheque check online');
  const methodPrepositions = words('in by via through with');
  const unsupportedQualifiers = words('gst tax discount interest surcharge');
  const unsafeTail = words('then twice thrice each refund refunds correct maybe roughly approximately around about next behalf installment installments instalment instalments change remaining balance baki baaki अगले अगली बार लगभग वापसी సుమారు తర్వాత మళ్ళీ మళ్లీ');
  const goodsUnits = words('kg kilo kilos kilogram kilograms g gram grams litre litres liter liters ml millilitre millilitres packet packets piece pieces dozen dozens किलो किलोग्राम ग्राम लीटर मिलीलीटर पैकेट पीस दर्जन కిలో కిలోలు గ్రాములు లీటరు లీటర్లు ప్యాకెట్ ప్యాకెట్లు ముక్కలు డజను');
  const completedEnglishPayment = words('paid repaid gave');
  const teluguQuestionVerb = words('ఇచ్చారా ఇచ్చాడా ఇచ్చిందా కట్టారా కట్టాడా కట్టిందా చెల్లించారా చెల్లించాడా చెల్లించిందా తీసుకున్నారా తీసుకున్నాడా తీసుకుందా');
  const hindiNegativeMarker = words('na naa न ना');
  const indirectSpeech = words('said says told asked asks mentioned thinks agreed suggested requested claims apparently wants wanted want plan plans intended needs should could can must yesterday tomorrow earlier later last previous kal beeta pichle kaha bola boli poocha puucha chahiye chahta chahti कल बीते पिछले कहा बोला बोली पूछा चाहिए चाहता चाहती నిన్న రేపు అన్నాడు అన్నారు చెప్పాడు చెప్పారు అడిగాడు అడిగారు కావాలి');
  const unnamedCustomer = words('i we me us he she they it you him her them customer someone somebody main maine hum ham woh who मैं मैंने हम वह उसने कोई ग्राहक నేను మేము మీరు అతను ఆమె తను వాళ్లు');
  const completedSale = words('took bought liya liye likh likho raayi rayi rayandi tisukunnadu लिया लिए लिख लिखो రాయి రాయండి తీసుకున్నాడు తీసుకున్నారు తీసుకుంది');
  const completedRepayment = words('paid repaid gave diya diye jama chukaya ichadu icchadu ichindi icharu iccharu kattadu kattaru kattindi दिया दिए दिये जमा चुकाया चुकाए चुकाई चुकाईं ఇచ్చాడు ఇచ్చారు ఇచ్చింది కట్టాడు కట్టారు కట్టింది జమ చెల్లించాడు చెల్లించారు చెల్లించింది');
  const total = words('total summary మొత్తం टोटल कुल');
  const today = words('today aaj ivala iroju ఈరోజు ఇవాళ आज');
  const credit = words('udhaar udhar likh likho liya liye le lo add credit took owes appu raayi rayi rayandi tisukunnadu అప్పు రాయి రాయండి తీసుకున్నాడు తీసుకున్నారు తీసుకుంది ఉద్దెర उधार उधर लिखो लिख लिया ले');
  const gave = words('gave');
  const filler = words('ne ka ki ke ko se me mein ye hai hain tha saman samaan saamaan sauda cheez item items for from of the a an to i is how what do does did was it them record give given got back please entry account now or ya లేదా या kiye kiya kar karo kare కి కు ను ని గారికి గారుకు ఖాతా किए किया ने का की के को से में है हैं था सामान मुझे कर करो खाता');
  const ignored = [undo, payment, balance, total, today, credit, gave, filler, currency, conjunctions];
  const negative = words('- ( minus negative माइनस ऋण మైనస్');
  const bareNumber = /^[+-]?(?:\d[\d,.]*|\.\d+)$/;
  const positiveNumber = /^\+?(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/;
  const toPaise = amount => Math.round(amount * 100);
  const entryPaise = (type, amount) => (type === 'add' ? 1 : -1) * toPaise(amount);
  const normalizeDigits = text => text.replace(/[౦-౯०-९]/g, digit =>
    '౦౧౨౩౪౫౬౭౮౯०१२३४५६७८९'.indexOf(digit) % 10);
  const isNumberWord = word => quantities.has(word) || scales.has(word) || ambiguous.has(word) || fractionModifiers.has(word) || fusedTelugu.has(word);
  const startsAmount = word => /\d/.test(word) || isNumberWord(word.toLowerCase());
  const normalizeMoney = text => normalizeDigits(text)
    .replace(/(?<=\d)\/[-−–](?=$|[\s.,!?।॥:;()"“”])/g, ' ')
    .replace(/−/g, '-')
    .replace(/(?<![\p{L}\p{M}\p{N}_])(?:rs\.?|inr)(?=\s*(?:[+–—-]\s*)?(\d|\.\d|[\p{L}\p{M}]+))/giu,
      (marker, next) => startsAmount(next) ? ' ' + marker + ' ' : marker)
    .replace(/[–—](?=\s*(?:(?:₹|rs\.?|inr)\s*)*(\d|\.\d|[\p{L}\p{M}]+))/giu,
      (dash, next) => startsAmount(next) ? '-' : dash);
  // Leave enough precision for converting a paise total to rupees for display.
  const maxExactPaise = 2 ** 52 - 1;
  const validAmount = amount => amount > 0 && Number.isSafeInteger(toPaise(amount)) && toPaise(amount) <= maxExactPaise;

  function literalAmount(text) {
    if (!positiveNumber.test(text)) return NaN;
    const plain = text.replace(/[+,]/g, '');
    const amount = Number(plain);
    const [whole, fraction = ''] = plain.split('.');
    const exactPaise = Number(whole + fraction.padEnd(2, '0'));
    return validAmount(amount) && toPaise(amount) === exactPaise ? amount : NaN;
  }

  function readAmount(input) {
    const text = normalizeMoney(input).trim().replace(/^(?:₹|rs\.?|inr)\s*/i, '').replace(/^\./, '0.');
    const amount = literalAmount(text);
    return Number.isNaN(amount) ? null : amount;
  }

  // Keep a transcript a single bounded instruction. Preserve digit grouping,
  // decimal punctuation, Indic joiners and ordinary terminal punctuation.
  function acceptableCommand(text) {
    if(typeof text!=='string'||text.length>2048)return false;
    if(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/u.test(text))return false;
    const trimmed=text.trim();
    return !/[\r\n\u2028\u2029;]/u.test(trimmed) &&
      !/\p{Nd}\s*[.!।]\s+\p{L}/u.test(trimmed) &&
      !/\p{Nd}\s*[(\/]\s*\p{L}/u.test(trimmed);
  }

  function tokenize(text) {
    return normalizeMoney(text.toLowerCase().normalize())
      .replace(/[’]/g, "'").replace(/'s(?=\W|$)/g, '')
      .replace(/(?:[\u200c\u200d]|(?<=్))(కి|కు)(?=\s|\p{P}|$)/gu, ' $1')
      .replace(/[\u200c\u200d]/g, '')
      .replace(/(?:గారి(కి)|గారు(కు))(?=\s|\p{P}|$)/gu, (_match, ki, ku) => 'గారు ' + (ki ?? ku))
      .replace(/₹/g, ' ₹ ')
      .replace(/\(/g, ' ( ')
      .replace(/(?<![\p{L}\p{M}\p{N}_])-(?=([\p{L}\p{M}]+))/gu, (dash, word) =>
        isNumberWord(word) || currency.has(word) ? '- ' : dash)
      .replace(/(?<=\d),(?!\d)|(?<!\d),|\.(?![\d.])|[!?।॥:;)"“”]/g, ' ')
      .replace(/(?<!\d)[.–—](?!\d)/g, ' ')
      .replace(/(?<![\d.])\.(?=\d)/g, '0.')
      .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(?=[a-z]+\b)/g, '$1 ')
      .trim().split(/\s+/).filter(Boolean).flatMap(word => fusedTelugu.get(word) ?? [word]);
  }

  function queryNameNoise(tokens) {
    const noise = new Set();
    for (const [i, word] of tokens.entries()) {
      if ((i === 0 || i === tokens.length - 1) && questionParticle.has(word)) noise.add(i);
      if (accountPhraseAt(tokens, i)) {
        noise.add(i + 1);
        noise.add(i + 2);
      }
      if (word === 'గారి' && balance.has(tokens[i + 1])) noise.add(i);
      if (word === 'ఖాతాలో' && balance.has(tokens[i + 1])) {
        noise.add(i);
        if (tokens[i - 1] === 'గారి') noise.add(i - 1);
      }
      if (i === tokens.length - 1 && queryEnding.has(word) &&
        (balance.has(tokens[i - 1]) || total.has(tokens[i - 1]))) noise.add(i);
    }
    return noise;
  }

  function accountPhraseAt(tokens, i) {
    return accountGenitive.has(tokens[i]) && hindiAccount.has(tokens[i + 1]) && accountParticle.has(tokens[i + 2]);
  }

  function explicitLedgerInstruction(tokens, nameTokens, intent) {
    const recipient = tokens.length - nameTokens.length - 1;
    if (recipient < 3 || tokens[recipient] !== 'for' ||
      !nameTokens.every((word, index) => word === tokens[recipient + 1 + index])) return false;
    const verb = tokens[0];
    if (verb !== 'record' && !(verb === 'add' && intent === 'add')) return false;
    const label = intent === 'add' ? 'credit' : 'repayment';
    const details = tokens.slice(1, recipient);
    if (details[0] === 'a') details.shift();
    if (details[0] === label) {
      details.shift();
      if (details[0] === 'of') details.shift();
    } else if (details.at(-1) === label) {
      details.pop();
    } else {
      return false;
    }
    return containsOnlyAmount(details);
  }

  function containsOnlyAmount(tokens) {
    const amount = amountOf(tokens, true);
    return amount.value !== null &&
      tokens.every((word, index) => amount.used.has(index) || currency.has(word));
  }

  function incomingPayment(tokens) {
    const received = tokens[0] === 'i' || tokens[0] === 'we' ? 1 : 0;
    if (tokens[received] === 'received') {
      const from = tokens.indexOf('from', received + 1);
      if (from > received + 1 && from < tokens.length - 1 && containsOnlyAmount(tokens.slice(received + 1, from))) {
        return [from + 1, tokens.length];
      }
    }
    const ending = tokens.at(-1);
    if (ending === 'mile' || ending === 'मिले' || ending === 'माइल') {
      const from = tokens.findIndex(word => word === 'se' || word === 'से');
      const amount = tokens.slice(from + 1, -1);
      // Chrome can write "माइल" for "मिले". Require an explicit currency cue for that form.
      if (from > 0 && (ending !== 'माइल' || (tokens[from] === 'से' && amount.some(word => currency.has(word)))) &&
        containsOnlyAmount(amount)) return [0, from];
    }
    return null;
  }

  function canSaveImmediately(text, name, intent) {
    if(!acceptableCommand(text))return false;
    const tokens = tokenize(text);
    const parsed = parse(text);
    if (parsed.explicitIntent !== intent || parsed.invalidAmount || parsed.amount === null ||
      key(parsed.name) !== key(name)) return false;
    const nameTokens = tokenize(name);
    if (!nameTokens.some(word => /\p{L}/u.test(word) && !honorifics.has(word)) ||
      tokens.some(word => indirectSpeech.has(word) || balance.has(word) || total.has(word) || word === 'owes')) {
      return false;
    }
    if (explicitLedgerInstruction(tokens, nameTokens, intent)) return true;
    const payer = intent === 'pay' && incomingPayment(tokens);
    if (payer && payer[1] - payer[0] === nameTokens.length &&
      nameTokens.every((word, index) => word === tokens[payer[0] + index])) return true;
    const start = today.has(tokens[0]) ? 1 : 0;
    let actionStart = start + nameTokens.length;
    if (intent === 'add' && accountPhraseAt(tokens, actionStart) &&
      tokens.slice(actionStart + 3).some(word => writeCredit.has(word))) actionStart += 3;
    const action = tokens.slice(actionStart);
    const next = action[0];
    const hasAction = intent === 'add'
      ? action.some(word => completedSale.has(word))
      : action.some(word => completedRepayment.has(word) || returnedMoney.has(word));
    return Boolean(next) &&
      nameTokens.every((word, index) => word === tokens[start + index]) &&
      hasAction &&
      (payerMarker.has(next) || credit.has(next) || payment.has(next) || gave.has(next) ||
        (intent === 'add' && teluguRecipient.has(next) && action.some(word => teluguCreditWrite.has(word))) ||
        currency.has(next) || startsAmount(next));
  }

  function isSimpleSpokenName(name) {
    const tokens = tokenize(name);
    return /\p{L}/u.test(tokens[0] ?? '') && !unnamedCustomer.has(tokens[0]) &&
      (tokens.length === 1 || (tokens.length === 2 && honorifics.has(tokens[1])));
  }

  function amountOf(tokens, expectingAmount) {
    const parts = tokens.map((word, i) => {
      if (bareNumber.test(word)) {
        return { value: literalAmount(word), literal: true };
      }
      if (scales.has(word)) return { scale: scales.get(word) };
      if (quantities.has(word)) return { value: quantities.get(word) };
      if (ambiguous.has(word) && (scales.has(tokens[i + 1]) || currency.has(tokens[i + 1]) ||
        (expectingAmount && tokens.length === 1))) return { value: ambiguous.get(word) };
      return null;
    });
    // Consume conventional quarter/half modifiers only next to an explicit
    // scale; do not guess what an unscaled phrase such as "sawa 300" means.
    for (let i = 0; i < tokens.length; i++) {
      if (!fractionModifiers.has(tokens[i])) continue;
      const delta = fractionModifiers.get(tokens[i]);
      const next = parts[i + 1];
      if (next?.scale) {
        parts[i] = { value: 1 + delta };
      } else if (next && Number.isInteger(next.value) && next.value >= 1 &&
        next.value <= 9 && parts[i + 2]?.scale) {
        parts[i] = { value: next.value + delta };
        parts[i + 1] = { consumed: true };
      } else if (next) {
        parts[i] = { value: NaN };
      }
    }
    const used = new Set();
    let subtotal = 0;
    let group = 0;
    let current = null;
    let lastScale = Infinity;
    let lastPart = null;
    let ended = false;
    let multipleAmounts = false;
    let invalid = false;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part?.consumed) { used.add(i); continue; }
      if (!part) {
        if (negative.has(tokens[i])) {
          let next = i + 1;
          while (currency.has(tokens[next])) next++;
          if (parts[next]) {
            used.add(i);
            invalid = true;
            continue;
          }
        }
        if (used.size && conjunctions.has(tokens[i]) && parts[i + 1]) continue;
        ended ||= used.size > 0;
        continue;
      }
      used.add(i);
      if (ended) {
        invalid = true;
        multipleAmounts = true;
      }
      if (part.scale) {
        if (part.scale === 100) {
          if (group) invalid = true;
          group = (current ?? 1) * 100;
        } else {
          if (part.scale >= lastScale) invalid = true;
          subtotal += (group + (current ?? (group ? 0 : 1))) * part.scale;
          group = 0;
          lastScale = part.scale;
        }
        current = null;
      } else if (current === null) {
        current = part.value;
        if (group && current >= 100) invalid = true;
      } else if (!lastPart.literal && !part.literal && current >= 20 &&
        current % 10 === 0 && part.value < 10) {
        current += part.value;
      } else {
        invalid = true;
      }
      lastPart = part;
    }

    const value = subtotal + group + (current ?? 0);
    invalid ||= used.size > 0 && !validAmount(value);
    return { value: used.size && !invalid ? value : null, used, invalid, multipleAmounts };
  }

  function revisedAmount(text) {
    if(!acceptableCommand(text))return undefined;
    const match = text.trim().match(/^(?:(?:change|correct|set)\s+(?:the\s+)?amount\s+to|(?<hindi>राशि\s+बदलकर)|మొత్తం\s+మార్చి)\s+(?<amountText>.+)$/iu);
    if (!match) return undefined;
    const { hindi, amountText } = match.groups;
    if (/[?？%$€£¥]/u.test(amountText)) return null;
    const tokens = tokenize(amountText);
    if (hindi) {
      if (tokens.at(-2) === 'कर' && tokens.at(-1) === 'दो') tokens.splice(-2);
      // Treat "सो" as "सौ" only for a standalone amount in this Hindi correction.
      if (tokens[0] === 'सो' && tokens.slice(1).every(word => currency.has(word))) tokens[0] = 'सौ';
    }
    const amount = amountOf(tokens, true);
    if (tokens.some((word, i) => {
      if (amount.used.has(i) || currency.has(word)) return false;
      return !conjunctions.has(word) || !amount.used.has(i - 1) || !amount.used.has(i + 1);
    })) return null;
    return amount.value;
  }

  // Explicit aggregate questions must never be mistaken for a customer or day summary.
  const outstandingQuestions = new Set([
    'total outstanding', 'total balance', 'total due', 'total amount due',
    'what is total due', 'what is the total due', 'what is the total outstanding',
    'how much is outstanding in total', 'how much do all customers owe',
    'how much does everyone owe', 'all customer balances', 'all outstanding balances',
    'sab ka kitna baaki hai', 'sabka kitna baaki hai', 'sab ka kitna baki hai',
    'sab milake kitna baaki hai', 'sab mila ke kitna baaki hai',
    'सबका कितना बाकी है', 'सब का कितना बाकी है', 'कुल कितना बकाया है',
    'कुल बकाया', 'सभी ग्राहकों का कुल बकाया',
    'అందరి బాకీ ఎంత', 'మొత్తం బాకీ ఎంత', 'మొత్తం బాకీ', 'అందరి మొత్తం బాకీ ఎంత'
  ]);

  const periodQuestions = new Map([
    ['yesterday total','yesterday'], ['what was yesterday total','yesterday'], ['show yesterday total','yesterday'],
    ['last seven days total','week'], ['last 7 days total','week'], ['weekly total','week'], ['total for the last seven days','week'],
    ['this month total','month'], ['monthly total','month'], ['month to date total','month'], ['show this month total','month'],
    ['last month total','previousMonth'], ['previous month total','previousMonth'], ['total for last month','previousMonth'],
    ['पिछले महीने का कुल हिसाब','previousMonth'], ['pichle mahine ka total','previousMonth'], ['గత నెల మొత్తం','previousMonth'],
    ['show me total this month','month'], ['show me last month total','previousMonth'],
    ['कल का कुल हिसाब','yesterday'], ['बीते सात दिनों का कुल हिसाब','week'], ['इस महीने का कुल हिसाब','month'],
    ['kal ka total','yesterday'], ['pichle saat din ka total','week'], ['is mahine ka total','month'],
    ['నిన్నటి మొత్తం','yesterday'], ['గత ఏడు రోజుల మొత్తం','week'], ['ఈ నెల మొత్తం','month']
  ]);

  function parse(text, { expectingAmount = false, expectingName = false } = {}) {
    if(!acceptableCommand(text))return {intent:'blocked',explicitIntent:'blocked',name:'',amount:null,invalidAmount:false};
    const tokens = tokenize(text);
    const has = group => tokens.some(word => group.has(word));
    const phrase = tokens.filter(word => word !== '(').join(' ');
    const undoText = phrase.replace(/^please | please$/g, '');
    if (['credit aging report','show credit aging','बकाया की उम्र','బాకీ వయస్సు నివేదిక'].includes(undoText))
      return {intent:'aging',explicitIntent:'aging',name:'',amount:null,invalidAmount:false,multipleAmounts:false};
    if (periodQuestions.has(undoText)) {
      const intent = 'report:' + periodQuestions.get(undoText);
      return { intent, explicitIntent: intent, name: '', amount: null, invalidAmount: false, multipleAmounts: false };
    }
    if (outstandingQuestions.has(undoText)) {
      return { intent: 'outstanding', explicitIntent: 'outstanding', name: '', amount: null, invalidAmount: false, multipleAmounts: false };
    }
    const hasRefundDirection = has(refundDirection) || has(teluguRecipient);
    const amountBefore = i => i > 0 && (currency.has(tokens[i - 1]) || startsAmount(tokens[i - 1]));
    const returnIndex = tokens.findIndex((word, i) => {
      if (!returnedMoney.has(word)) return false;
      const next = tokens[i + 1];
      const after = tokens[i + 2];
      return returnedAction.has(next) ||
        ((next === 'kar' || next === 'कर') && returnedAction.has(after)) ||
        ((next === 'ki' && after === 'hai') || (next === 'की' && after === 'है')) ||
        (hasRefundDirection && amountBefore(i));
    });
    const returned = returnIndex >= 0;
    const payer = returned ? tokens.findIndex((word, i) => i < returnIndex && payerMarker.has(word)) : -1;
    const unsafeReturn = returned && (payer < 1 || hasRefundDirection || has(uncertainReturn) ||
      !amountBefore(returnIndex));
    const incoming = incomingPayment(tokens);
    const paid = has(payment) || returned || incoming;
    const conflictingActions = paid && has(credit);
    const statedPayer = tokens.findIndex(word => payerMarker.has(word));
    const hindiNegation = tokens.some((word, i) => {
      if (!hindiNegativeMarker.has(word)) return false;
      const next = tokens[i + 1];
      return [undo, payment, credit].some(group => group.has(next)) ||
        (statedPayer > 0 && i > statedPayer && Boolean(next) && (currency.has(next) || startsAmount(next)));
    });
    const question = /[?？]/.test(text) || /^(did|does|has|have|was|can|is|should|could|what|why|when|who|how) /.test(phrase) ||
      questionParticle.has(tokens[0]) || questionParticle.has(tokens.at(-1)) || has(teluguQuestionVerb);
    const blocked = { intent: 'blocked', explicitIntent: 'blocked', name: '', amount: null, invalidAmount: false };
    if (has(negation) || hindiNegation || has(uncertain) || unsafeReturn || conflictingActions ||
      (has(undo) && (question || !undoCommands.has(undoText)))) {
      return blocked;
    }
    if (undoCommands.has(undoText)) {
      return { intent: 'undo', explicitIntent: 'undo', name: '', amount: null, invalidAmount: false };
    }
    const dailyCustomer = [
      ['paymentsToday', /^(?:how much did (.+) pay today|(.+) paid how much today|(.+) ne aaj kitna diya|(.+) ने आज कितने रुपये दिए|(.+) ఈరోజు ఎంత చెల్లించాడు)$/u],
      ['creditToday', /^(?:how much did (.+) borrow today|(.+) borrowed how much today|(.+) ने आज कितना उधार लिया|(.+) ఈరోజు ఎంత అప్పు తీసుకున్నాడు)$/u]
    ].map(([kind,pattern]) => [kind,phrase.match(pattern)]).find(([,match])=>match);
    if (dailyCustomer) {
      const [kind,match]=dailyCustomer, name=match.slice(1).find(Boolean), nameTokens=tokenize(name);
      if (!nameTokens.length || nameTokens.some(word=>/\d/u.test(word) || currency.has(word) ||
        isNumberWord(word) || indirectSpeech.has(word) || payment.has(word) || credit.has(word) ||
        balance.has(word) || conjunctions.has(word) || alternatives.has(word) || unnamedCustomer.has(word)) ||
        !nameTokens.some(word=>/\p{L}/u.test(word) && !honorifics.has(word))) return blocked;
      const intent='customer:'+kind;
      return {intent,explicitIntent:intent,name:name.replace(/(^|[ -])[a-z]/g,part=>part.toUpperCase()),amount:null,invalidAmount:false,multipleAmounts:false};
    }
    const reminder = phrase.match(/^(?:prepare (?:a )?(?:payment )?reminder for (.+)|(.+) ko reminder (?:banao|bhejo)|(.+) को भुगतान की याद दिलाएँ|(.+) కి చెల్లింపు గుర్తు చేయండి)$/u);
    if (reminder) {
      const name = reminder.slice(1).find(Boolean);
      const nameTokens = tokenize(name);
      if (!nameTokens.length || nameTokens.some(word => /\d/u.test(word) || currency.has(word) ||
        isNumberWord(word) || indirectSpeech.has(word) || payment.has(word) || credit.has(word) ||
        balance.has(word) || conjunctions.has(word) || alternatives.has(word) || unnamedCustomer.has(word)) ||
        !nameTokens.some(word => /\p{L}/u.test(word) && !honorifics.has(word))) return blocked;
      return { intent: 'reminder', explicitIntent: 'reminder', name: name.replace(/(^|[ -])[a-z]/g, part => part.toUpperCase()), amount: null, invalidAmount: false, multipleAmounts: false };
    }
    // This is a credit ledger, not a shopping cart. Refuse quantities before
    // inferring any action or asking a follow-up about a guessed amount.
    if (tokens.some((word,i) => goodsUnits.has(word) && i > 0 && startsAmount(tokens[i-1])) ||
        tokens.some(word => /\d+(?:[.,]\d+)?(?:kg|kilo|g|gram|l|litre|liter|ml|pcs?|किलो|ग्राम|लीटर|కిలో|లీటరు)$/iu.test(word))) return blocked;
    // Full settlement is a dedicated, amount-free command. Its amount is
    // resolved from the saved account by the dialogue, never by this parser.
    const settlement = phrase.match(/^(?:settle (?:the )?(?:full )?balance for (.+)|(.+) का पूरा बकाया जमा करें|(.+) పూర్తి బాకీ చెల్లింపు నమోదు చేయండి)$/u);
    if (settlement) {
      const name = settlement.slice(1).find(Boolean);
      const nameTokens = tokenize(name);
      if (question || !nameTokens.length || nameTokens.some(word =>
        /\d/u.test(word) || currency.has(word) || isNumberWord(word) || indirectSpeech.has(word) ||
        payment.has(word) || credit.has(word) || balance.has(word) || conjunctions.has(word) ||
        alternatives.has(word) || unnamedCustomer.has(word)) ||
        !nameTokens.some(word => /\p{L}/u.test(word) && !honorifics.has(word))) return blocked;
      return { intent: 'settle', explicitIntent: 'settle',
        name: name.replace(/(^|[ -])[a-z]/g, part => part.toUpperCase()),
        amount: null, invalidAmount: false, multipleAmounts: false };
    }
    const amount = amountOf(tokens, expectingAmount);
    // Treat "baki" as a balance cue in a Hinglish question, including transcripts
    // that drop "kitna". Keep it in names on writes and explicit English queries.
    const bakiIndex = !amount.used.size && !paid && !has(credit) && !has(gave) && !has(total) &&
      (!expectingName || tokens.includes('kitna') || tokens.includes('kitni')) &&
      (!has(balance) || tokens.some(word=>['kitna','entha','enta'].includes(word)))
      ? tokens.findIndex((word, i) => i > 0 && word === 'baki' && tokens.slice(i + 1).every(tail => bakiEnding.has(tail)))
      : -1;
    const canRead = amount.value === null && !amount.invalid;
    const balanceQuery = canRead && (has(balance) || bakiIndex >= 0);
    const dailyQuery = canRead && has(total) && has(today);
    const queryNoise = balanceQuery || dailyQuery ? queryNameNoise(tokens) : null;
    const hasDailyName = dailyQuery && tokens.some((word, i) => word !== '(' &&
      !queryNoise.has(i) && !ignored.some(group => group.has(word)) && !honorifics.has(word));
    let explicitIntent = null;
    if (dailyQuery && !hasDailyName) explicitIntent = 'total';
    else if (balanceQuery) explicitIntent = 'balance';
    else if (has(total) && canRead) explicitIntent = 'total';
    else if (paid) explicitIntent = 'pay';
    else if (has(credit)) explicitIntent = 'add';
    else if (has(gave)) explicitIntent = 'pay';
    else if (has(today) && !amount.used.size) explicitIntent = 'total';

    const intent = explicitIntent || (amount.used.size ? 'add' : 'unknown');
    // Stated balances are not new sales; generic returns may refer to goods.
    if (amount.used.size && (tokens.includes('owes') || tokens.includes('returned'))) return blocked;
    if (intent === 'balance' && paid && !tokens.some(word=>
      ['balance','baaki','baki','bakaya','bakki','outstanding','owe','owes','బాకీ','బ్యాలెన్స్','बाकी','बकाया','बैलेंस'].includes(word))) return blocked;
    // Exact period phrases were handled above. Refuse unsupported historical
    // queries rather than returning the current balance or today's total.
    if ((intent === 'total' || intent === 'balance') &&
      (has(nonToday) || has(weekdays) || tokens.some(word =>
        ['last','previous','week','month','year','pichle','mahine','पिछले','महीने','साल','హफ्ता','వారం','నెల','సంవత్సరం','గత','నిన్నటి'].includes(word)))) return blocked;
    if ((question && (intent === 'add' || intent === 'pay')) ||
      (intent === 'pay' && hasRefundDirection && !incoming)) return blocked;
    if ((intent === 'pay' || intent === 'add') && amount.used.size) {
      const firstAmount = Math.min(...amount.used);
      const lastAmount = Math.max(...amount.used);
      const hasForeignSymbol = /[$€£¥%]/u.test(text);
      const hasOtherUnits = tokens.some((word, i) => otherMoneyUnits.has(word) &&
        (i > lastAmount || i === firstAmount - 1));
      const hasOtherDate = tokens.some((word, i) => nonToday.has(word) &&
        (i === 0 || i > lastAmount)) ||
        (tokens[0] === 'last' || tokens[0] === 'previous' || tokens[lastAmount + 1] === 'last' ||
          tokens[lastAmount + 1] === 'previous');
      const ambiguousDirection = intent === 'pay' && !incoming &&
        tokens.slice(0, firstAmount).some(word => completedEnglishPayment.has(word)) &&
        tokens.slice(lastAmount + 1).some(word => directionPrepositions.has(word));
      const questionTag = tokens.at(-1) === 'right' && lastAmount < tokens.length - 1;
      const tail = tokens.slice(lastAmount + 1);
      // In a completed English amount phrase, a comma followed by another
      // name is not part of the payer. Do not merge it into a new account.
      const separatedName = intent==='pay' && tokens.some(word=>completedEnglishPayment.has(word)) &&
        /\p{Nd}(?:\s*(?:rupees?|rs|inr|₹))?\s*,\s*(?!thanks\b|thank you\b|please\b|today\b|in cash\b|via upi\b)\p{L}/iu.test(text);
      const unsupportedContext = tail.some(word => weekdays.has(word) || unsupportedQualifiers.has(word) || unsafeTail.has(word)) ||
        tail.some((word, i) => word === 'last' || word === 'previous' ||
          (word === 'this' && ['morning', 'afternoon', 'evening', 'week', 'month'].includes(tail[i + 1])));
      // The ledger only records current INR transactions. Never manufacture a
      // customer name or reinterpret a different unit, date or payment direction.
      // "in advance" explicitly describes a payment; other advance wording
      // is not interpreted as a date or a second account.
      if (hasForeignSymbol || hasOtherUnits || hasOtherDate || ambiguousDirection || questionTag || unsupportedContext || separatedName) return blocked;
    }
    // Reject explicit unsupported numeric formats even if the tokenizer found no valid number.
    if ((intent === 'pay' || intent === 'add' || expectingAmount) &&
      /(?:[$€£¥%]|\p{Nd}\s*[+−–—*×÷/=\-]\s*\p{Nd}|\p{Nd}[eE][+-]?\p{Nd}|\p{Nd}\s*[kKmM](?![\p{L}\p{M}]))/u.test(text)) return blocked;
    const compound = tokens.some((word, i) => alternatives.has(word) ||
      (conjunctions.has(word) && !(amount.used.has(i - 1) && amount.used.has(i + 1))));
    if (compound && !amount.invalid && (intent === 'add' || intent === 'pay' || intent === 'unknown')) return blocked;
    // A recognizer can write "समन" for "सामान" inside the quoted-price clause.
    const goodsIndex = intent === 'add' && amount.value !== null ? tokens.findIndex((word, i) =>
      word === 'समन' && tokens[i - 1] === 'का' && tokens[i + 1] === 'लिया' &&
      (amount.used.has(i - 2) || (currency.has(tokens[i - 2]) && amount.used.has(i - 3)))) : -1;
    const accountIndex = intent === 'add' && has(writeCredit)
      ? tokens.findIndex((_, i) => accountPhraseAt(tokens, i)) : -1;
    // "returned" is action context, not part of a customer's name.
    const returnModifier = intent === 'pay' ? tokens.findIndex((word, i) =>
      (word === 'తిరిగి' || word === 'tirigi') && completedRepayment.has(tokens[i + 1]) && amount.used.size > 0 &&
      [...amount.used].some(index => index < i)) : -1;
    // Strip a payment method only when an explicit suffix follows the money.
    // A customer called Cash or UPI is otherwise a valid account name.
    const suffixNoise = new Set();
    if ((intent === 'pay' || intent === 'add') && amount.value !== null) {
      const first = Math.min(...amount.used), last = Math.max(...amount.used);
      // Remove "only" in amount context, not from a customer's given name.
      for (let i = first - 1; i >= 0 && currency.has(tokens[i]); i--) {
        if (tokens[i - 1] === 'only' && i > 1) suffixNoise.add(i - 1);
      }
      if (first > 1 && tokens[first - 1] === 'only') suffixNoise.add(first - 1);
      if (tokens.at(-1) === 'only' && last < tokens.length - 1) suffixNoise.add(tokens.length - 1);
      if (tokens.at(-1)==='thanks' && last<tokens.length-1) suffixNoise.add(tokens.length-1);
      if (tokens.at(-2)==='thank' && tokens.at(-1)==='you' && last<tokens.length-2) {
        suffixNoise.add(tokens.length-2);suffixNoise.add(tokens.length-1);
      }
      if (intent === 'pay') {
        if (tokens.at(-2)==='in' && tokens.at(-1)==='advance' && last < tokens.length-2) {
          suffixNoise.add(tokens.length-2);suffixNoise.add(tokens.length-1);
        }
        let end = tokens.length - 1;
        while (end > last && (today.has(tokens[end]) || currency.has(tokens[end]) || tokens[end] === 'only')) end--;
        if (end > last && paymentMethods.has(tokens[end])) {
          suffixNoise.add(end);
          if (end - 1 > last && methodPrepositions.has(tokens[end - 1])) suffixNoise.add(end - 1);
        }
      }
    }
    const auxiliaryIndex = intent === 'pay' && amount.value !== null
      ? tokens.findIndex((word, i) => i > 0 && word === 'has' &&
        ['paid', 'repaid'].includes(tokens[i + 1]) && [...amount.used].some(index => index > i + 1))
      : -1;
    // Recognize a narrow completed English credit-sale frame. Preserve all
    // other words for explicit review; do not guess item names or quantities.
    const saleNoise = new Set();
    if (intent === 'add' && amount.value !== null && tokens.at(-2) === 'on' && tokens.at(-1) === 'credit') {
      const bought = tokens.indexOf('bought');
      const first = Math.min(...amount.used), last = Math.max(...amount.used);
      const prefix = tokens.slice(bought + 1, first).filter(word=>!currency.has(word)).join(' ');
      const suffix = tokens.slice(last + 1, -2);
      if (bought > 0 && bought < first && (prefix === '' || prefix === 'goods worth') && suffix.every(word=>currency.has(word))) {
        for(let i=bought;i<first;i++) saleNoise.add(i);
        saleNoise.add(tokens.length-2);
      }
    }
    const nameWords = tokens.filter((word, i) => (bakiIndex < 0 || i < bakiIndex) &&
      (!incoming || (i >= incoming[0] && i < incoming[1])) &&
      i !== goodsIndex && i !== returnIndex && i !== returnModifier && i !== auxiliaryIndex &&
      !suffixNoise.has(i) && !saleNoise.has(i) && !queryNoise?.has(i) && word !== '(' &&
      !(accountIndex >= 0 && i >= accountIndex && i <= accountIndex + 2) &&
      !amount.used.has(i) && !ignored.some(group => group.has(word)) &&
      !(word === 'दो' && tokens[i - 1] === 'लिख'));
    const name = nameWords.some(word => !honorifics.has(word))
      ? nameWords.join(' ').replace(/(^|[ -])[a-z]/g, part => part.toUpperCase())
      : '';
    return {
      intent,
      name,
      amount: amount.value,
      explicitIntent,
      invalidAmount: amount.invalid,
      multipleAmounts: amount.multipleAmounts
    };
  }

  const key = name => name.toLowerCase().normalize().replace(/[\u200c\u200d]/g, '')
    .split(/\s+/).filter(word => !honorifics.has(word)).join('');

  const accountKey = (name, aliases) => {
    const normalized = key(name);
    return aliases?.get(normalized)?.key ?? normalized;
  };

  function recentRepeat(entries, aliases, proposed, now = Date.now()) {
    const amount = toPaise(proposed.amount);
    const index = entries.findLastIndex(entry => {
      const age = now - entry.ts;
      return age >= 0 && age < 60_000 && entry.type === proposed.type &&
        toPaise(entry.amount) === amount && accountKey(entry.key, aliases) === proposed.account;
    });
    return index < 0 ? null : index + ':' + entries[index].ts;
  }

  function customerBalances(entries, aliases) {
    const customers = new Map();
    for (const entry of entries) {
      const alias = aliases?.get(key(entry.key));
      const customerKey = alias?.key ?? key(entry.key);
      let customer = customers.get(customerKey);
      if (!customer) {
        customer = { name: alias?.name ?? entry.name, paise: 0 };
        customers.set(customerKey, customer);
      }
      customer.paise += entryPaise(entry.type, entry.amount);
    }
    return customers;
  }

  function outstandingTotals(entries, aliases) {
    let due = 0, advance = 0, dueAccounts = 0, advanceAccounts = 0;
    for (const { paise } of customerBalances(entries, aliases).values()) {
      if (paise > 0) { due += paise; dueAccounts++; }
      if (paise < 0) { advance -= paise; advanceAccounts++; }
    }
    return { due: due / 100, advance: advance / 100, dueAccounts, advanceAccounts };
  }

  // Allocate repayments and advances to oldest credits first for an estimated
  // aging view. No invoice-level allocation is stored or asserted.
  function creditAging(entries, aliases, now = new Date()) {
    const days = value => {
      const d = new Date(value);
      const utc = new Date(0);
      utc.setUTCFullYear(d.getFullYear(),d.getMonth(),d.getDate());
      return utc.getTime()/86400000;
    };
    const today = days(now);
    const remaining = new Map([...customerBalances(entries,aliases)].filter(([,c])=>c.paise>0).map(([k,c])=>[k,c.paise]));
    const byAccount = new Map();
    const buckets = [0,0,0,0,0]; // 0–7, 8–30, 31–90, 91+, future/unknown
    // Net positive balance consists of newest credits after FIFO repayment.
    // Sorting only credit entries is sufficient, even with prior advances.
    const credits = entries.filter(e=>e.type==='add').sort((a,b)=>b.ts-a.ts);
    for (const entry of credits) {
      const k = accountKey(entry.key,aliases), due=remaining.get(k) ?? 0;
      if (due<=0) continue;
      const paid = Math.min(due,toPaise(entry.amount));
      if (paid<=0) continue;
      remaining.set(k,due-paid);
      const age=today-days(entry.ts);
      const bucket=!Number.isFinite(age)||age<0?4:age<=7?0:age<=30?1:age<=90?2:3;
      buckets[bucket]+=paid;
      const item=byAccount.get(k)??{buckets:[0,0,0,0,0],oldestDays:null};
      item.buckets[bucket]+=paid;
      if(bucket!==4) item.oldestDays=Math.max(item.oldestDays??0,age);
      byAccount.set(k,item);
    }
    return {buckets,byAccount};
  }

  // Matches UTF-8 encoding, including astral characters and replacement
  // characters for unpaired UTF-16 surrogates; no large byte allocation.
  function utf8Size(text) {
    let size=0;
    for(const char of text){
      const code=char.codePointAt(0);
      size+=code<=0x7f?1:code<=0x7ff?2:code<=0xffff?3:4;
    }
    return size;
  }

  function ledgerAmountsFit(entries) {
    let remaining = maxExactPaise;
    for (const entry of entries) {
      const paise = toPaise(entry.amount);
      if (!Number.isSafeInteger(paise) || paise < 0 ||
        (entry.amount !== 0 && literalAmount(String(entry.amount)) !== entry.amount) || paise > remaining) return false;
      remaining -= paise;
    }
    return true;
  }

  function balanceOf(entries, customerKey, aliases) {
    return (customerBalances(entries, aliases).get(accountKey(customerKey, aliases))?.paise ?? 0) / 100;
  }

  function todayTotal(entries, now = new Date()) {
    const today = now.toDateString();
    let given = 0;
    let received = 0;
    for (const entry of entries) {
      if (new Date(entry.ts).toDateString() !== today) continue;
      if (entry.type === 'add') given += toPaise(entry.amount);
      if (entry.type === 'pay') received += toPaise(entry.amount);
    }
    return { given: given / 100, received: received / 100 };
  }

  // Local calendar boundaries are constructed as dates rather than subtracting
  // 24-hour milliseconds, so days around daylight-saving transitions remain valid.
  function periodTotals(entries, period, now = new Date()) {
    const year = now.getFullYear(), month = now.getMonth(), day = now.getDate();
    const today = new Date(year, month, day);
    let start, end;
    if (period === 'yesterday') {
      start = new Date(year, month, day - 1); end = today;
    } else if (period === 'week') {
      start = new Date(year, month, day - 6); end = new Date(year, month, day + 1);
    } else if (period === 'month') {
      start = new Date(year, month, 1); end = new Date(year, month, day + 1);
    } else if (period === 'previousMonth') {
      start = new Date(year, month - 1, 1); end = new Date(year, month, 1);
    } else if (period === 'today') {
      start = today; end = new Date(year, month, day + 1);
    } else throw Error('Unknown report period');
    let given = 0, received = 0, count = 0;
    for (const entry of entries) {
      if (entry.ts < +start || entry.ts >= +end) continue;
      if (entry.type === 'add') given += toPaise(entry.amount);
      else if (entry.type === 'pay') received += toPaise(entry.amount);
      else continue;
      count++;
    }
    return { given: given / 100, received: received / 100, count, start: +start, end: +end };
  }

  // Opening and closing position use the same current alias graph as the
  // ledger; past alias arrangements and pre-correction values are not inferred.
  function periodPosition(entries, aliases, period, now=new Date()) {
    const totals=periodTotals(entries,period,now);
    const opening=new Map(),closing=new Map();
    for(const e of entries){
      if(e.ts>=totals.end)continue;
      const k=accountKey(e.key,aliases),amount=entryPaise(e.type,e.amount);
      if(e.ts<totals.start)opening.set(k,(opening.get(k)??0)+amount);
      closing.set(k,(closing.get(k)??0)+amount);
    }
    function split(map){
      let due=0,advance=0;
      for(const amount of map.values()){
        if(amount>0)due+=amount;else advance-=amount;
      }
      return {due,advance,net:due-advance};
    }
    const before=split(opening),after=split(closing);
    return {opening:before,closing:after,netChange:after.net-before.net};
  }

  // Use local calendar dates, not fixed 24-hour intervals (DST-safe).
  function localDayKey(date) {
    return [String(date.getFullYear()).padStart(4,'0'),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  }

  function dailyPeriod(entries, period, now=new Date()) {
    const {start,end}=periodTotals([],period,now);
    const byDay=new Map();
    for(const date=new Date(start);+date<end;date.setDate(date.getDate()+1)){
      byDay.set(localDayKey(date),{date:localDayKey(date),start:+date,given:0,received:0,count:0});
    }
    for(const entry of entries){
      if(entry.ts<start||entry.ts>=end)continue;
      const day=byDay.get(localDayKey(new Date(entry.ts)));
      if(!day)continue;
      if(entry.type==='add')day.given+=toPaise(entry.amount);
      else if(entry.type==='pay')day.received+=toPaise(entry.amount);
      else continue;
      day.count++;
    }
    return [...byDay.values()];
  }

  function dailyPeriodCsv(entries,period,now=new Date()){
    const decimal=paise=>Math.floor(paise/100)+'.'+String(paise%100).padStart(2,'0');
    return ['Local date,Credit given (INR),Repayments (INR),Transactions',
      ...dailyPeriod(entries,period,now).map(day=>[day.date,decimal(day.given),decimal(day.received),day.count].join(','))].join('\r\n')+'\r\n';
  }

  function transactionCsv(entries, aliases) {
    const customers = customerBalances(entries, aliases);
    const rows = ['Timestamp (UTC),Customer,Transaction type,Amount (INR)'];
    for (const entry of entries) {
      const customer = customers.get(accountKey(entry.key, aliases));
      const name = customer.name;
      // A visible label keeps formula-like names literal in spreadsheet imports.
      const literal = /^[\s\p{Cf}']*[=+@\-＝＋＠－]/u.test(name) ? 'Customer: ' + name : name;
      const escaped = '"' + literal.replaceAll('"', '""') + '"';
      const paise = toPaise(entry.amount);
      const amount = Math.floor(paise / 100) + '.' + String(paise % 100).padStart(2, '0');
      rows.push([new Date(entry.ts).toISOString(), escaped, entry.type === 'add' ? 'Credit sale' : 'Repayment', amount].join(','));
    }
    return rows.join('\r\n') + '\r\n';
  }

  g.KhataCore = { parse, acceptableCommand, canSaveImmediately, isSimpleSpokenName, readAmount, revisedAmount, key, accountKey, recentRepeat, balanceOf, customerBalances, outstandingTotals, creditAging, utf8Size, ledgerAmountsFit, maxExactPaise, todayTotal, periodTotals, periodPosition, dailyPeriod, dailyPeriodCsv, entryPaise, transactionCsv };
  if (typeof module !== 'undefined') module.exports = g.KhataCore;
})(typeof window !== 'undefined' ? window : globalThis);
