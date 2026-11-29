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
  quantitiesFor(12, 'barah बारह');
  quantitiesFor(15, 'pandrah पंद्रह పదిహేను');
  quantitiesFor(20, 'twenty bees बीस ఇరవై iravai');
  quantitiesFor(25, 'pachis pachchis पच्चीस');
  quantitiesFor(30, 'thirty tees तीस ముప్పై muppai');
  quantitiesFor(40, 'forty chalis chaalis चालीस నలభై nalabhai');
  quantitiesFor(50, 'fifty pachas pachaas पचास యాభై yabhai');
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
    [100, 'hundred sau सौ వంద వందలు వందల vanda vandalu vandala'],
    [1000, 'thousand hazaar hazar हज़ार हजार వేయి వెయ్యి వేలు వేల veyyi velu vela'],
    [100000, 'lakh lakhs लाख లక్ష లక్షలు లక్షల laksha lakshalu'],
    [10000000, 'crore crores करोड़ కోటి కోట్లు కోట్ల koti kotlu']
  ]) {
    for (const word of words(text)) scales.set(word, value);
  }
  const conjunctions = words('and और');
  const alternatives = words('or ya या లేదా మరియు');
  const honorifics = words('ji garu గారు जी జీ');
  const currency = words('₹ rupaye rupay rupees rupee rs inr రూపాయలు రూపాయి rupayalu रुपये रुपए रुपया रूपये');
  const paiseUnits = words('paise paisa पैसे पैसा పైసలు పైసా');
  const undo = words('undo cancel galat thappu radhu రద్దు తప్పు रद्द गलत हटाओ');
  const undoCommands = new Set(['undo', 'undo last entry', 'undo the last entry', 'cancel last entry', 'రద్దు', 'रद्द', 'हटाओ']);
  const negation = words("not no never don't didn't doesn't hasn't haven't isn't wasn't weren't won't wouldn't cannot can't nahi nahin nhi mat नहीं नही मत లేదు ఇవ్వలేదు కట్టలేదు చెల్లించలేదు చెల్లించవద్దు వద్దు కాదు ledu vaddu");
  const uncertain = words('if maybe suppose perhaps might will would almost nearly shayad अगर शायद ఒకవేళ');
  const payment = words('paid pay payment repay repaid repayment jama diya diye chukaya ichadu icchadu ichindi kattadu kattindi జమ ఇచ్చాడు ఇచ్చారు ఇచ్చింది కట్టాడు కట్టారు కట్టింది जमा दिया दिए दिये चुकाया चुकाए चुकाये चुकाई चुकाईं भुगतान చెల్లించాడు చెల్లించారు చెల్లించింది');
  const balance = words('baaki balance bakaya bakki outstanding kitna entha enta much owe బాకీ ఎంత బ్యాలెన్స్ बाकी बकाया कितना बैलेंस');
  const bakiEnding = words('kitna kitni hai hain bacha bachi undi');
  const amountQuestions = words('kitna kitni entha enta');
  const accountGenitive = words('ke के');
  const accountParticle = words('ka me mein का में मे');
  const hindiAccount = words('khate खाते');
  const writeCredit = words('likh likho लिख लिखो');
  const queryEnding = words('batao bataye bataiye boliye undi बताओ बताइए बताइये बताएं बोलिए ఉంది ఉన్నది');
  const returnedMoney = words('wapas vaapas vapas वापस वापिस');
  const returnedAction = words('kiye kiya किए किया किये diya diye दिया दिए दिये');
  const payerMarker = words('ne ने');
  const refundDirection = words('ko को i main maine hum ham humne hamne मैं मैंने मैने हमने हम');
  const teluguRecipient = words('కి కు');
  const teluguCreditWrite = words('రాయి రాయండి');
  const uncertainReturn = words('na naa न ना kya क्या');
  const questionParticle = words('kya क्या కదా కాదా');
  const otherMoneyUnits = words('paise paisa पैसे पैसा పైసలు పైసా usd eur gbp dollar dollars euro euros pound pounds cents percent percentage');
  const nonToday = words('yesterday tomorrow earlier later kal कल निन्न నిన్న రేపు');
  const directionPrepositions = words('to for from');
  const weekdays = words('monday tuesday wednesday thursday friday saturday sunday सोमवार मंगलवार बुधवार गुरुवार शुक्रवार शनिवार रविवार సోమవారం మంగళవారం బుధవారం గురువారం శుక్రవారం శనివారం ఆదివారం');
  const paymentMethods = words('cash upi card cheque check online');
  const methodPrepositions = words('in by via through with');
  const unsupportedQualifiers = words('gst tax discount interest surcharge');
  const completedEnglishPayment = words('paid repaid gave');
  const teluguQuestionVerb = words('ichara icchara icchaara kattara chellinchara చెల్లించారా చెల్లించాడా చెల్లించిందా ఇచ్చారా ఇచ్చాడా ఇచ్చిందా కట్టారా కట్టాడా కట్టిందా తీసుకున్నారా తీసుకున్నాడా తీసుకుందా');
  const hindiNegativeMarker = words('na naa न ना');
  const indirectSpeech = words('said says told asked asks mentioned thinks agreed suggested requested claims apparently wants wanted want plan plans intended needs should could can must yesterday tomorrow earlier later last previous kal beeta pichle kaha bola boli poocha puucha chahiye chahta chahti कल बीते पिछले कहा बोला बोली पूछा चाहिए चाहता चाहती నిన్న రేపు అన్నాడు అన్నారు చెప్పాడు చెప్పారు అడిగాడు అడిగారు కావాలి');
  const unnamedCustomer = words('i we me us he she they it you him her them customer someone somebody main maine hum ham woh who मैं मैंने हम वह उसने कोई ग्राहक నేను మేము మీరు అతను ఆమె తను వాళ్లు');
  const completedSale = words('took bought liya liye likh likho raayi rayi rayandi tisukunnadu teesukunnadu tisukunnaru teesukunnaru लिया लिए लिये लिख लिखो रాయి రాయండి తీసుకున్నాడు తీసుకున్నారు తీసుకుంది రాయి రాయండి');
  const completedRepayment = words('paid repaid gave diya diye jama chukaya ichadu icchadu ichindi kattadu kattindi दिया दिए दिये जमा चुकाया चुकाए चुकाये चुकाई चुकाईं ఇచ్చాడు ఇచ్చారు ఇచ్చింది కట్టాడు కట్టారు కట్టింది జమ చెల్లించాడు చెల్లించారు చెల్లించింది');
  const total = words('total summary మొత్తం टोटल कुल');
  const today = words('today aaj ivala iroju ఈరోజు ఇవాళ आज');
  const credit = words('udhaar udhar likh likho liya liye le lo add credit took owes appu raayi rayi rayandi tisukunnadu teesukunnadu tisukunnaru teesukunnaru అప్పు రాయి రాయండి తీసుకున్నాడు తీసుకున్నారు తీసుకుంది ఉద్దెర उधार उधर लिखो लिख लिया ले');
  const gave = words('gave');
  const romanTeluguRecipient = words('ki ku gariki garuku');
  const romanTeluguWrite = words('raayi rayi rayandi');
  const teluguRepayment = words('ichadu icchadu icharu iccharu ichindi icchindi kattadu kattaru kattindi chellinchadu chellincharu జమ ఇచ్చాడు ఇచ్చారు ఇచ్చింది కట్టాడు కట్టారు కట్టింది చెల్లించాడు చెల్లించారు చెల్లించింది');
  const filler = words('ne ka ki ke ko se me mein ye hai hain tha saman samaan saamaan sauda cheez item items for from of the a an to i is how what do does did was it them record give given got back please entry account now or ya లేదా या kiye kiya kar karo kare కి కు ను ని గారికి గారుకు ఖాతా किए किया ने का की के को से में है हैं था सामान मुझे कर करो खाता');
  const ignored = [undo, payment, teluguRepayment, balance, total, today, credit, gave, filler, currency, conjunctions];
  const negative = words('- ( minus negative माइनस ऋण మైనస్');
  const bareNumber = /^[+-]?(?:\d[\d,.]*|\.\d+)$/;
  const positiveNumber = /^\+?(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/;
  const toPaise = amount => Math.round(amount * 100);
  const entryPaise = (type, amount) => (type === 'add' ? 1 : -1) * toPaise(amount);
  const normalizeDigits = text => text.replace(/[౦-౯०-९]/g, digit =>
    '౦౧౨౩౪౫౬౭౮౯०१२३४५६७८९'.indexOf(digit) % 10);
  const isNumberWord = word => quantities.has(word) || scales.has(word) || ambiguous.has(word) || fractionModifiers.has(word);
  const isAmountPart = word => bareNumber.test(word ?? '') || isNumberWord(word);
  const isDecimalPart = word => word === 'zero' || isAmountPart(word);
  const displayName = name => name.replace(/(^|[ -])[a-z]/g, part => part.toUpperCase());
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
      .trim().split(/\s+/).filter(Boolean);
  }

  function queryNameNoise(tokens) {
    const noise = new Set();
    for (const [i, word] of tokens.entries()) {
      if ((i === 0 || i === tokens.length - 1) && questionParticle.has(word)) noise.add(i);
      if (accountPhraseAt(tokens, i)) {
        noise.add(i + 1);
        noise.add(i + 2);
      }
      if (word === 'ఖాతాలో' && balance.has(tokens[i + 1])) {
        noise.add(i);
        if (tokens[i - 1] === 'గారి') noise.add(i - 1);
      }
      if (word === 'khata' && tokens[i - 1] === 'gari' && tokens[i + 1] === 'lo' && balance.has(tokens[i + 2])) {
        noise.add(i - 1);
        noise.add(i);
        noise.add(i + 1);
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

  const upiPrepositions = words('by via using through');

  function paymentMethodStart(tokens, end = tokens.length) {
    const method = tokens[end - 1];
    const preposition = tokens[end - 2];
    if (method === 'cash') return end - (preposition === 'in' ? 2 : 1);
    if (method === 'upi' && upiPrepositions.has(preposition)) return end - 2;
    return end;
  }

  function containsOnlyPaymentAmount(tokens) {
    return containsOnlyAmount(tokens.slice(0, paymentMethodStart(tokens)));
  }

  function shopRecipientStart(tokens, end) {
    if (tokens[end - 2] === 'to' && ['me', 'us'].includes(tokens[end - 1])) return end - 2;
    if (tokens[end - 3] === 'to' && tokens[end - 2] === 'the' && tokens[end - 1] === 'shop') return end - 3;
    return end;
  }

  function hindiUpiClause(tokens, payer) {
    const end = ['hai', 'hain', 'है', 'हैं'].includes(tokens.at(-1)) ? tokens.length - 1 : tokens.length;
    const action = end - 1;
    // Hindi speech recognition can confuse "दिए" (gave) with "लिए" (took).
    const needsType = ['liya', 'liye', 'लिया', 'लिए', 'लिये'].includes(tokens[action]);
    if (!needsType && !completedRepayment.has(tokens[action])) return null;
    const verb = !needsType && ['दे', 'चुका'].includes(tokens[action - 1]) ? action - 1 : action;
    const method = tokens.findIndex((word, i) => i > payer && i + 1 < verb &&
      (word === 'upi' || word === 'यूपीआई') && (tokens[i + 1] === 'se' || tokens[i + 1] === 'से'));
    if (method < 0) return null;
    const amountThenMethod = method + 2 === verb && containsOnlyAmount(tokens.slice(payer + 1, method));
    const methodThenAmount = method === payer + 1 && containsOnlyAmount(tokens.slice(method + 2, verb));
    return amountThenMethod || methodThenAmount ? { method, action, needsType } : null;
  }

  function englishCreditPurchase(tokens) {
    const end = tokens.at(-1) === 'today' ? tokens.length - 1 : tokens.length;
    const action = tokens.findIndex(word => word === 'bought' || word === 'took');
    if (action < 1) return -1;
    const onCredit = tokens[end - 2] === 'on' && tokens[end - 1] === 'credit';
    const tookGoods = tokens[action] === 'took' && tokens[end - 2] === 'in' && tokens[end - 1] === 'goods';
    if (!onCredit && !tookGoods) return -1;

    let amountStart = action + 1;
    let amountEnd = end - 2;
    if (tokens[amountStart] === 'goods' && tokens[amountStart + 1] === 'worth') amountStart += 2;
    if (tokens.slice(amountEnd - 3, amountEnd).join(' ') === 'worth of goods') amountEnd -= 3;
    return (onCredit && amountStart === amountEnd) || containsOnlyAmount(tokens.slice(amountStart, amountEnd)) ? action : -1;
  }

  const hasMoneyUnit = tokens => tokens.some(word => currency.has(word) || paiseUnits.has(word));

  function incomingPayment(tokens) {
    const start = tokens[0] === 'i' || tokens[0] === 'we' ? 1 : 0;
    const action = tokens[start];
    if (action === 'received' || action === 'collected') {
      const from = tokens.indexOf('from', start + 1);
      const amount = tokens.slice(start + 1, from);
      if (from > start + 1 && from < tokens.length - 1 && (action === 'received' || hasMoneyUnit(amount)) &&
          containsOnlyPaymentAmount(amount)) {
        return [from + 1, tokens.length];
      }
    }

    const repayment = tokens.findIndex(word => word === 'returned' || word === 'repaid');
    const payerStart = today.has(tokens[0]) ? 1 : 0;
    if (repayment > payerStart && !unnamedCustomer.has(tokens[payerStart])) {
      const end = shopRecipientStart(tokens, tokens.at(-1) === 'today' ? tokens.length - 1 : tokens.length);
      const start = tokens[repayment + 1] === 'a' && scales.has(tokens[repayment + 2]) ? repayment + 2 : repayment + 1;
      const amount = tokens.slice(start, end);
      if ((tokens[repayment] === 'repaid' || hasMoneyUnit(amount)) && containsOnlyPaymentAmount(amount)) {
        return [payerStart, repayment];
      }
    }

    const ending = tokens.at(-1);
    if (ending === 'received' && !unnamedCustomer.has(tokens[payerStart])) {
      // Require a named account and an explicit money unit in "Sharma ji ka ₹100 received".
      const accountEnd = tokens.findIndex(word => word === 'ka' || word === 'का');
      const amount = tokens.slice(accountEnd + 1, -1);
      if (accountEnd > payerStart && hasMoneyUnit(amount) && containsOnlyAmount(amount)) {
        return [payerStart, accountEnd];
      }
    }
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
    if (intent === 'add' && englishCreditPurchase(tokens) === actionStart &&
      nameTokens.every((word, index) => word === tokens[start + index])) return true;
    if (intent === 'add' && accountPhraseAt(tokens, actionStart) &&
      tokens.slice(actionStart + 3).some(word => writeCredit.has(word))) actionStart += 3;
    const action = tokens.slice(actionStart);
    const next = action[0];
    const hasAction = intent === 'add'
      ? action.some(word => completedSale.has(word))
      : action.some(word => completedRepayment.has(word) || teluguRepayment.has(word) || returnedMoney.has(word));
    return Boolean(next) &&
      nameTokens.every((word, index) => word === tokens[start + index]) &&
      hasAction &&
      (payerMarker.has(next) || credit.has(next) || payment.has(next) || teluguRepayment.has(next) || gave.has(next) ||
        (intent === 'add' && teluguRecipient.has(next) && action.some(word => teluguCreditWrite.has(word))) ||
        (intent === 'add' && romanTeluguRecipient.has(next) && action.some(word => romanTeluguWrite.has(word))) ||
        currency.has(next) || startsAmount(next));
  }

  const spokenTitles = words('bhai bhaiya didi भाई भैया दीदी');

  function isSimpleSpokenName(name) {
    const tokens = tokenize(name);
    return /\p{L}/u.test(tokens[0] ?? '') && !unnamedCustomer.has(tokens[0]) &&
      !spokenTitles.has(tokens[0]) &&
      (tokens.length === 1 || (tokens.length === 2 && (honorifics.has(tokens[1]) || spokenTitles.has(tokens[1]))));
  }

  function amountOf(tokens, expectingAmount) {
    const point = tokens.findIndex((word, i) => word === 'point' && isDecimalPart(tokens[i - 1]));
    if (point >= 0) return spokenDecimalOf(tokens, point, expectingAmount);
    const unit = tokens.findIndex((word, i) => paiseUnits.has(word) && isAmountPart(tokens[i - 1]));
    if (unit < 0) return wholeAmountOf(tokens, expectingAmount);

    let start = unit;
    while (isAmountPart(tokens[start - 1])) start--;

    // Parse the minor units separately so they never become whole rupees.
    const minorTokens = tokens.slice(start, unit);
    const minor = minorTokens.length === 1 && /^0+$/.test(minorTokens[0])
      ? 0 : wholeAmountOf([...minorTokens, '₹'], true).value;
    const connector = conjunctions.has(tokens[start - 1]);
    const boundary = start - 1 - Number(connector);
    const rupees = wholeAmountOf(tokens.map((word, i) => i >= start && i <= unit ? '' : word), expectingAmount);
    const rupeePositions = [...rupees.used];
    const used = new Set(rupeePositions);
    for (let i = start - Number(connector); i <= unit; i++) used.add(i);
    const negativeMinor = negative.has(tokens[start - 1]);
    if (negativeMinor) used.add(start - 1);
    const repeatedUnit = tokens.slice(unit + 1).some(word => paiseUnits.has(word));
    const lastRupee = rupeePositions.at(-1);
    const hasRupeeUnit = (currency.has(tokens[boundary]) && lastRupee === boundary - 1) ||
      (lastRupee === boundary && currency.has(tokens[rupeePositions[0] - 1]));
    const invalid = rupees.invalid || !Number.isInteger(minor) || minor > 99 || repeatedUnit ||
      negativeMinor || currency.has(tokens[unit + 1]) ||
      (rupees.used.size ? !Number.isInteger(rupees.value) || !hasRupeeUnit
        : connector || currency.has(tokens[boundary]));
    const totalPaise = toPaise(rupees.value ?? 0) + minor;
    const value = totalPaise / 100;
    const exact = !invalid && validAmount(value) && toPaise(value) === totalPaise;
    return { value: exact ? value : null, used, invalid: !exact, multipleAmounts: rupees.multipleAmounts || repeatedUnit };
  }

  function spokenDecimalOf(tokens, point, expectingAmount) {
    let start = point - 1;
    while (isDecimalPart(tokens[start - 1]) ||
      (conjunctions.has(tokens[start - 1]) && isDecimalPart(tokens[start - 2]))) start--;
    let end = point + 1;
    while (isDecimalPart(tokens[end])) end++;

    const whole = tokens.slice(start, point);
    const rupees = whole.length === 1 && /^(?:zero|0+)$/.test(whole[0])
      ? 0 : wholeAmountOf([...whole, '₹'], true).value;
    const decimal = tokens.slice(point + 1, end).map(word => {
      if (word === 'zero' || /^\d{1,2}$/.test(word)) return word === 'zero' ? '0' : word;
      const digit = quantities.get(word);
      return Number.isInteger(digit) && digit >= 1 && digit <= 9 ? String(digit) : null;
    });
    const fraction = decimal.join('');
    const valid = Number.isInteger(rupees) && fraction.length > 0 && fraction.length <= 2 &&
      decimal.every(digit => digit !== null) && !tokens.includes('point', end) && !tokens.some(word => paiseUnits.has(word));

    // Feed the exact decimal through the same checks as a typed amount.
    const literal = valid ? rupees + '.' + fraction : '0';
    const normalized = tokens.map((word, i) => i === start ? literal : i > start && i < end ? '' : word);
    const result = wholeAmountOf(normalized, expectingAmount);
    for (let i = start; i < end; i++) result.used.add(i);
    if (paiseUnits.has(tokens[end])) result.used.add(end);
    return result;
  }

  function wholeAmountOf(tokens, expectingAmount) {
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
        multipleAmounts ||= part.literal || lastPart.literal || conjunctions.has(tokens[i - 1]);
      }
      lastPart = part;
    }

    const value = subtotal + group + (current ?? 0);
    invalid ||= used.size > 0 && !validAmount(value);
    return { value: used.size && !invalid ? value : null, used, invalid, multipleAmounts };
  }

  function revisedAmount(text) {
    const match = text.trim().match(/^(?:(?:change|correct|set)\s+(?:the\s+)?amount\s+to|(?<hindi>राशि\s+बदलकर)|మొత్తం\s+మార్చి)\s+(?<amountText>.+)$/iu);
    if (!match) return undefined;
    const { hindi, amountText } = match.groups;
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
    'how much is owed to the shop', 'कुल बकाया कितना है',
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

  function parse(text, { expectingAmount = false, expectingName = false } = {}) {
    const tokens = tokenize(text);
    const has = group => tokens.some(word => group.has(word));
    const phrase = tokens.filter(word => word !== '(').join(' ');
    const undoText = phrase.replace(/^please | please$/g, '');
    if (outstandingQuestions.has(undoText)) {
      return { intent: 'outstanding', explicitIntent: 'outstanding', name: '', amount: null, invalidAmount: false, multipleAmounts: false };
    }
    const hasTeluguRepayment = has(teluguRepayment);
    const hasRomanTeluguWrite = has(romanTeluguWrite);
    const hasRefundDirection = has(refundDirection) || has(teluguRecipient) ||
      (hasTeluguRepayment && has(romanTeluguRecipient));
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
    const paid = has(payment) || hasTeluguRepayment || returned || incoming;
    const conflictingActions = paid && has(credit);
    const directPayment = tokens.findIndex(word => word === 'paid' || word === 'gave' || word === 'repaid');
    const paymentEnd = tokens.at(-1) === 'today' ? tokens.length - 1 : tokens.length;
    const detailsEnd = shopRecipientStart(tokens, paymentEnd);
    const recipient = directPayment >= 0 ? tokens.indexOf('to', directPayment + 1) : -1;
    // A purchase or payment to someone else does not establish a repayment to this shop.
    const unclearRecipient = recipient >= 0 && recipient !== detailsEnd;
    const collection = tokens.findIndex(word => word === 'received' || word === 'collected');
    const unclearPaymentPurpose = [directPayment, collection].some(index =>
      index >= 0 && tokens.indexOf('for', index + 1) >= 0);
    const statedPayer = tokens.findIndex(word => payerMarker.has(word));
    const hindiNegation = tokens.some((word, i) => {
      if (!hindiNegativeMarker.has(word)) return false;
      const next = tokens[i + 1];
      return [undo, payment, teluguRepayment, credit].some(group => group.has(next)) ||
        (statedPayer > 0 && i > statedPayer && Boolean(next) && (currency.has(next) || startsAmount(next)));
    });
    const question = /[?？]/.test(text) || /^(did|does|has|have|was|can|is|should|could|what|why|when|who|how) /.test(phrase) ||
      questionParticle.has(tokens[0]) || questionParticle.has(tokens.at(-1)) || has(teluguQuestionVerb);
    const blocked = { intent: 'blocked', explicitIntent: 'blocked', name: '', amount: null, invalidAmount: false };
    if (has(negation) || hindiNegation || has(uncertain) || unsafeReturn || conflictingActions ||
      unclearPaymentPurpose || unclearRecipient ||
      (has(undo) && (question || !undoCommands.has(undoText)))) {
      return blocked;
    }
    if (undoCommands.has(undoText)) {
      return { intent: 'undo', explicitIntent: 'undo', name: '', amount: null, invalidAmount: false };
    }
    if (/^(?:who owes the most|which customer owes the most|sabse zyada baaki kiska hai)$/.test(phrase)) {
      return { intent: 'highest-due', explicitIntent: 'highest-due', name: '', amount: null, invalidAmount: false };
    }
    const tillDay = phrase.match(/^(?:how much did (?:i|we) (?:collect|receive|sell on credit)|how much credit did (?:i|we) give) (today|yesterday)$/)?.[1];
    const tillPeriod = tillDay || (/^(?:(?:what was )?yesterday total|total yesterday)$/.test(phrase) ? 'yesterday' : null);
    const todayInHindi = /^आज (?:कितना जमा हुआ|कितने पैसे मिले)$/.test(phrase) ||
      /^aaj (?:kitna jama hua|kitne paise mile)$/.test(phrase);
    if (tillPeriod || todayInHindi) {
      return {
        intent: 'total', explicitIntent: 'total', period: tillPeriod || 'today',
        name: '', amount: null, invalidAmount: false, multipleAmounts: false
      };
    }
    const customerActivity = phrase.match(/^how much did (?:i|we) (?:collect|receive) from (.+?)(?: (today|yesterday))?$/) ??
      phrase.match(/^how much did (.+) (?:pay|repay|give)(?: (today|yesterday))?$/) ??
      phrase.match(/^(.+) (?:paid|repaid) how much(?: (today|yesterday))?$/);
    if (customerActivity) {
      const [, name, period] = customerActivity;
      const intent = period ? 'customer-total' : 'payment-period';
      return {
        intent, explicitIntent: intent, period, name: displayName(name), amount: null,
        invalidAmount: false, multipleAmounts: false
      };
    }
    const remainingBalance = phrase.match(/^how much does (.+?) (?:still owe|have left to pay)$/);
    if (remainingBalance) {
      return {
        intent: 'balance', explicitIntent: 'balance', name: displayName(remainingBalance[1]),
        amount: null, invalidAmount: false, multipleAmounts: false
      };
    }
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
    // An unqualified return can refer to goods or money leaving the shop.
    if (!paid && !has(credit) && amount.used.size && tokens.includes('returned')) return blocked;
    // Treat "baki" as a balance cue in a Hinglish question, including transcripts
    // that drop "kitna". Keep it in names on writes and explicit English queries.
    const bakiIndex = !amount.used.size && !paid && !has(credit) && !has(gave) && !has(total) &&
      (!expectingName || has(amountQuestions)) &&
      (!has(balance) || has(amountQuestions))
      ? tokens.findIndex((word, i) => i > 0 && word === 'baki' &&
        tokens.slice(i + 1).every(tail => bakiEnding.has(tail) || queryEnding.has(tail)))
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
    if ((question && (intent === 'add' || intent === 'pay')) ||
      (intent === 'pay' && hasRefundDirection && !incoming)) return blocked;
    if ((intent === 'pay' || intent === 'add') && amount.used.size) {
      const firstAmount = Math.min(...amount.used);
      const lastAmount = Math.max(...amount.used);
      const hasForeignSymbol = /[$€£¥%]/u.test(text);
      const hasOtherUnits = !amount.invalid && tokens.some((word, i) => otherMoneyUnits.has(word) &&
        !amount.used.has(i) && (i > lastAmount || i === firstAmount - 1));
      const hasOtherDate = tokens.some((word, i) => nonToday.has(word) &&
        (i === 0 || i > lastAmount)) ||
        (tokens[0] === 'last' || tokens[0] === 'previous' || tokens[lastAmount + 1] === 'last' ||
          tokens[lastAmount + 1] === 'previous');
      const ambiguousDirection = intent === 'pay' && !incoming &&
        tokens.slice(0, firstAmount).some(word => completedEnglishPayment.has(word)) &&
        tokens.some((word, i) => i > lastAmount && directionPrepositions.has(word) &&
          !(word === 'to' && i === detailsEnd));
      const questionTag = tokens.at(-1) === 'right' && lastAmount < tokens.length - 1;
      const tail = tokens.slice(lastAmount + 1);
      const unsupportedContext = tail.some(word => weekdays.has(word) || unsupportedQualifiers.has(word)) ||
        tail.some((word, i) => word === 'last' || word === 'previous' ||
          (word === 'this' && ['morning', 'afternoon', 'evening', 'week', 'month'].includes(tail[i + 1])));
      // The ledger only records current INR transactions. Never manufacture a
      // customer name or reinterpret a different unit, date or payment direction.
      if (hasForeignSymbol || hasOtherUnits || hasOtherDate || ambiguousDirection || questionTag || unsupportedContext) return blocked;
    }
    // Reject explicit unsupported numeric formats even if the tokenizer found no valid number.
    if ((intent === 'pay' || intent === 'add') && /(?:[$€£¥%]|\d\s*\/\s*\d|\d[eE][+-]?\d)/u.test(text)) return blocked;
    const compound = tokens.some((word, i) => alternatives.has(word) ||
      (conjunctions.has(word) && !amount.used.has(i) && !(amount.used.has(i - 1) && amount.used.has(i + 1))));
    if (compound && !amount.invalid && (intent === 'add' || intent === 'pay' || intent === 'unknown')) return blocked;
    // A recognizer can write "समन" for "सामान" inside the quoted-price clause.
    const goodsIndex = intent === 'add' && amount.value !== null ? tokens.findIndex((word, i) =>
      word === 'समन' && tokens[i - 1] === 'का' && tokens[i + 1] === 'लिया' &&
      (amount.used.has(i - 2) || (currency.has(tokens[i - 2]) && amount.used.has(i - 3)))) : -1;
    const accountIndex = intent === 'add' && has(writeCredit)
      ? tokens.findIndex((_, i) => accountPhraseAt(tokens, i)) : -1;
    // "लिए" also means "for". Here it completes the explicit credit action.
    const borrowedIndex = intent === 'add' && statedPayer > 0 ? tokens.findIndex((word, i) => {
      if (i <= statedPayer || (word !== 'लिए' && word !== 'लिये')) return false;
      const prior = tokens[tokens[i - 1] === 'ले' ? i - 2 : i - 1];
      return (prior === 'उधार' || prior === 'उधर') && tokens.slice(i + 1).every(tail => tail === 'हैं' || tail === 'है');
    }) : -1;
    const repaymentVerbIndex = intent === 'pay' && statedPayer > 0 ? tokens.findIndex((word, i) => {
      if (i <= statedPayer || !['दिया', 'दिए', 'दिये'].includes(tokens[i + 1])) return false;
      const afterAmount = amount.used.has(i - 1) || (currency.has(tokens[i - 1]) && amount.used.has(i - 2));
      // The recognizer can write "डे" for "दे" immediately after a spoken amount.
      return word === 'दे' || word === 'चुका' || (word === 'डे' && afterAmount);
    }) : -1;
    const purchaseIndex = intent === 'add' && !amount.invalid ? englishCreditPurchase(tokens) : -1;
    const methodStart = paymentMethodStart(tokens, detailsEnd);
    const paymentStart = directPayment + (tokens[directPayment + 1] === 'only' ? 2 : 1);
    const excludesMethod = intent === 'pay' && directPayment >= 0 && amount.value !== null &&
      methodStart < detailsEnd && containsOnlyAmount(tokens.slice(paymentStart, methodStart));
    const nameEnd = excludesMethod ? methodStart : recipient === detailsEnd ? detailsEnd : tokens.length;
    const upiClause = (intent === 'pay' || intent === 'add') && statedPayer > 0 && amount.value !== null
      ? hindiUpiClause(tokens, statedPayer) : null;
    const onlyIndex = intent === 'pay' && directPayment >= 0 && amount.value !== null ? tokens.findIndex((word, i) => {
      if (word !== 'only' || i <= directPayment) return false;
      if (i === directPayment + 1) {
        return amount.used.has(i + 1) || (currency.has(tokens[i + 1]) && amount.used.has(i + 2));
      }
      return i === nameEnd - 1 &&
        (amount.used.has(i - 1) || (currency.has(tokens[i - 1]) && amount.used.has(i - 2)));
    }) : -1;
    // "returned" is action context, not part of a customer's name.
    const returnModifier = intent === 'pay' ? tokens.findIndex((word, i) =>
      word === 'తిరిగి' && completedRepayment.has(tokens[i + 1]) && amount.used.size > 0 &&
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
      if (intent === 'pay') {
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
    const nameWords = tokens.filter((word, i) => i < nameEnd && (bakiIndex < 0 || i < bakiIndex) &&
      (!upiClause || (i !== upiClause.method && i !== upiClause.method + 1 &&
        (!upiClause.needsType || i !== upiClause.action))) &&
      !(bakiIndex > 0 && i === bakiIndex - 1 && word === 'kitni') &&
      (purchaseIndex < 0 || i < purchaseIndex) &&
      (!incoming || (i >= incoming[0] && i < incoming[1])) &&
      i !== goodsIndex && i !== borrowedIndex && i !== repaymentVerbIndex && i !== returnIndex && i !== onlyIndex &&
      i !== returnModifier && i !== auxiliaryIndex && !suffixNoise.has(i) &&
      !queryNoise?.has(i) && word !== '(' &&
      !(intent === 'add' && romanTeluguRecipient.has(word) && hasRomanTeluguWrite) &&
      !(accountIndex >= 0 && i >= accountIndex && i <= accountIndex + 2) &&
      !amount.used.has(i) && !ignored.some(group => group.has(word)) &&
      !(word === 'दो' && tokens[i - 1] === 'लिख'));
    const name = nameWords.some(word => !honorifics.has(word))
      ? displayName(nameWords.join(' '))
      : '';
    return {
      intent,
      name,
      amount: amount.value,
      explicitIntent: upiClause?.needsType ? null : explicitIntent,
      invalidAmount: amount.invalid,
      multipleAmounts: amount.multipleAmounts
    };
  }

  const key = name => name.toLowerCase().normalize().replace(/[\u200c\u200d]/g, '')
    .split(/\s+/).filter(word => !honorifics.has(word)).join('');

  function spokenNameKey(name) {
    // Use this only for suggestions. Existing account keys and backups keep the title.
    const nameParts = name.toLowerCase().normalize().trim().split(/\s+/).filter(word => !honorifics.has(word));
    if (nameParts.length > 1 && spokenTitles.has(nameParts.at(-1))) nameParts.pop();
    return key(nameParts.join(' '));
  }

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

  function highestDue(customers) {
    let highest = 0;
    let names = [];
    for (const { name, paise } of customers.values()) {
      if (paise <= 0 || paise < highest) continue;
      if (paise > highest) {
        highest = paise;
        names = [];
      }
      names.push(name);
    }
    return { due: highest / 100, names };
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

  g.KhataCore = { parse, canSaveImmediately, isSimpleSpokenName, readAmount, revisedAmount, key, spokenNameKey,
    accountKey, recentRepeat, balanceOf, customerBalances, outstandingTotals, highestDue,
    ledgerAmountsFit, todayTotal, entryPaise, transactionCsv };
  if (typeof module !== 'undefined') module.exports = g.KhataCore;
})(typeof window !== 'undefined' ? window : globalThis);
