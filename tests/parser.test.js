const assert = require('node:assert/strict');
const { test } = require('node:test');
const K = require('../app/khata-core.js');

const commands = [
  ['Sharma ji ne 300 ka saman liya, udhaar likh do', 'add', 'sharma', 300],
  ['Sharma ji ka kitna baaki hai?', 'balance', 'sharma', null],
  ['Sharma ji ne 300 ka saamaan liya, udhaar likh do', 'add', 'sharma', 300],
  ['शर्मा जी ने ३०० का सामान लिया, उधार लिख दो', 'add', 'शर्मा', 300],
  ['शर्मा जी ने 100 रूपये दिये', 'pay', 'शर्मा', 100],
  ['शर्मा जी का कितना बकाया है?', 'balance', 'शर्मा', null],
  ['शर्मा जी ने दो सौ रुपये दिये', 'pay', 'शर्मा', 200],
  ['aaj ka total', 'total', '', null],
  ['శర్మ గారికి 300 అప్పు రాయి', 'add', 'శర్మ', 300],
  ['Ramesh ne do sau rupaye diye', 'pay', 'ramesh', 200],
  ['Das ji ne 50 rupaye udhaar liya', 'add', 'das', 50],
  ['undo', 'undo', '', null],
  ['రమేష్ కి ఎంత బాకీ', 'balance', 'రమేష్', null],
  ['रमेश ने 500 जमा किए', 'pay', 'रमेश', 500],
  ['Ravi paid 150 rupees today', 'pay', 'ravi', 150],
  ['record a repayment of ₹1,25,000.50 for Ravi', 'pay', 'ravi', 125000.5],
  ['add credit for Priya: Rs. 12.35', 'add', 'priya', 12.35],
  ['how much does Ravi owe?', 'balance', 'ravi', null],
  ['what is Ravi’s balance today?', 'balance', 'ravi', null],
  ['what is today’s total?', 'total', '', null],
  ['Ravi paid two hundred and fifteen rupees', 'pay', 'ravi', 215],
  ['Ravi paid two hundred and five thousand', 'pay', 'ravi', 205000],
  ['Ravi paid one hundred thousand', 'pay', 'ravi', 100000],
  ['Ravi paid one lakh twenty-five thousand two hundred', 'pay', 'ravi', 125200],
  ['undo the last entry please', 'undo', '', null],
  ['Ravi repaid twenty-five', 'pay', 'ravi', 25],
  ['रवि ने डेढ़ सौ रुपये दिए', 'pay', 'रवि', 150],
  ['आज रवि ने १,२५,००० रुपये जमा किए', 'pay', 'रवि', 125000],
  ['రమేష్ గారికి మూడు వందల యాభై రూపాయలు అప్పు రాయండి', 'add', 'రమేష్', 350],
  ['రమేష్ గారికి ౨౫౦ రూపాయలు credit రాయి', 'add', 'రమేష్', 250],
  ['Ramesh garu rendu vandala rupayalu kattadu', 'pay', 'ramesh', 200],
  ['రమేష్‌కి ఎంత బాకీ', 'balance', 'రమేష్', null],
  ['Sharma जी ने 40 जमा किए', 'pay', 'sharma', 40],
  ['add credit for Sri Anil Kumar 20', 'add', 'srianilkumar', 20],
  ['paid 200', 'pay', '', 200],
  ['add credit for Ravi', 'add', 'ravi', null]
];

for (const transcript of [
  'do not undo', "don’t undo", 'Ravi said undo', 'undo and add 50 for Ravi',
  'Sharma ji did not pay 100 rupees', 'Did Ravi pay 100?', 'Ravi paid 100 and took 200 credit',
  'रवि ने १०० रुपये नहीं दिए', 'రమేష్ ౧౦౦ ఇవ్వలేదు', 'not 100',
  'Ravi won’t pay 100 rupees', 'Ravi paid 100 rupees?', 'Ravi ne 100 rupaye na diye',
  'undo?', 'Maybe add 100 for Ravi', 'Ravi will pay 100', 'Ravi and Priya paid 100', 'Ravi or Priya paid 100'
]) {
  test('blocks ' + transcript, () => {
    const result = K.parse(transcript, { expectingAmount: true });
    assert.equal(result.intent, 'blocked');
    assert.equal(result.explicitIntent, 'blocked');
    assert.equal(result.amount, null);
  });
}

for (const [transcript, intent, key, amount] of commands) {
  test(transcript, () => {
    const parsed = K.parse(transcript);
    assert.equal(parsed.intent, intent);
    assert.equal(K.key(parsed.name), key);
    assert.equal(parsed.amount, amount);
    assert.equal(parsed.invalidAmount, false);
  });
}

for (const amount of ['0.00', '-100', '-₹100', 'minus one hundred', '12.345', '1,00', '10 20', '10 or 20', 'one hundred one hundred']) {
  test('rejects invalid amount ' + amount, () => {
    const parsed = K.parse('Ravi paid ' + amount + ' rupees');
    assert.equal(parsed.intent, 'pay');
    assert.equal(parsed.name, 'Ravi');
    assert.equal(parsed.amount, null);
    assert.equal(parsed.invalidAmount, true);
  });
}

test('reads amounts in follow-ups and keeps currency formatting out of the customer name', () => {
  assert.equal(K.parse('दस', { expectingAmount: true }).amount, 10);
  assert.equal(K.parse('Das ji').name, 'Das Ji');
  assert.equal(K.parse('Das ji').amount, null);
  assert.equal(K.parse('credit 50 for ji').name, '');
  for (const [transcript, intent, amount] of [
    ['Sharma ji ne Rs.300 ka saman liya, udhaar likh do', 'add', 300],
    ['Sharma ji ne 100/- rupaye diye', 'pay', 100],
    ['Sharma ji ne INR100 diye', 'pay', 100],
    ['Sharma ji paid Rs.१००.५०', 'pay', 100.5],
    ['Sharma ji repaid ₹300/−.', 'pay', 300]
  ]) {
    const result = K.parse(transcript);
    assert.equal(result.intent, intent, transcript);
    assert.equal(result.amount, amount, transcript);
    assert.equal(result.name, 'Sharma Ji', transcript);
  }
  for (const invalid of [
    '–100', '— 100', '– one hundred', '– do sau', 'Rs.–100', 'Rs– 100',
    '−Rs.100', '–one hundred', '-one hundred', '—Rs. one hundred', 'INR−one hundred', 'Rs- one hundred',
    '(₹100)', '(₹ one hundred)', '(₹ Rs.100)', '−₹ Rs.100',
    'one hundred and ₹200', 'one hundred and ₹20', 'one hundred and Rs.20',
    'Rs.12.345', '100/-.50'
  ]) {
    const result = K.parse('Ravi paid ' + invalid);
    assert.equal(result.name, 'Ravi', invalid);
    assert.equal(result.amount, null, invalid);
    assert.equal(result.invalidAmount, true, invalid);
  }
  assert.equal(K.readAmount('Rs. १,२५,०००.५०'), 125000.5);
  assert.equal(K.readAmount('₹300/-'), 300);
  assert.equal(K.readAmount('−INR100'), null);
  assert.equal(K.readAmount('100/-.50'), null);
  for (const text of ['Sharma Ji Baki', 'Sharma ji ka kitna baki hai?', 'Sharma ji baki kitni hai?']) {
    const result = K.parse(text);
    assert.equal(result.intent, 'balance', text);
    assert.equal(result.name, 'Sharma Ji', text);
  }
  assert.equal(K.parse('Ravi Baki paid ₹100').name, 'Ravi Baki');
  assert.equal(K.parse('balance for Ravi Baki?').name, 'Ravi Baki');
  assert.equal(K.parse('Ravi Baki', { expectingName: true }).name, 'Ravi Baki');
  const localHindiSale = K.parse('शर्मा जी ने 300 का समन लिया उधर लिख दो');
  assert.equal(localHindiSale.intent, 'add');
  assert.equal(localHindiSale.amount, 300);
  assert.equal(localHindiSale.name, 'शर्मा जी');
  assert.equal(K.parse('समन जी ने 300 रुपए का समन लिया उधर लिख दो').name, 'समन जी');
  assert.equal(K.parse('समन जी ने ₹100 दिये').name, 'समन जी');
  assert.equal(K.revisedAmount('राशि बदलकर सौ कर दो।'), 100);
  assert.equal(K.revisedAmount('राशि बदलकर सो कर दो'), 100);
  assert.equal(K.revisedAmount('राशि बदलकर सो रुपये कर दो'), 100);
  assert.equal(K.revisedAmount('राशि बदलकर नहीं सो कर दो'), null);
  assert.equal(K.revisedAmount('राशि बदलकर सो और ₹200 कर दो'), null);
  assert.equal(K.revisedAmount('राशि बदलकर सौ और कर दो'), null);
  assert.equal(K.revisedAmount('राशि बदलकर दो सौ और पचास कर दो'), 250);
  assert.equal(K.parse('सो जी ने ₹100 दिये').name, 'सो जी');
});

test('balances and daily totals use integer paise and the local day', () => {
  const now = new Date(2026, 10, 27, 12);
  const entries = [
    { key: 'a', type: 'add', amount: 300, ts: +new Date(2026, 10, 26, 23, 59) },
    { key: 'a', type: 'pay', amount: 100, ts: +new Date(2026, 10, 27) },
    { key: 'b', type: 'add', amount: 0.1, ts: +now },
    { key: 'b', type: 'add', amount: 0.2, ts: +new Date(2026, 10, 27, 23, 59) },
    { key: 'b', type: 'pay', amount: 0.1, ts: +now },
    { key: 'c', type: 'add', amount: 45, ts: +new Date(2026, 10, 28) }
  ];
  assert.equal(K.balanceOf(entries, 'a'), 200);
  assert.equal(K.balanceOf(entries, 'b'), 0.2);
  assert.equal(K.balanceOf(entries, 'missing'), 0);
  assert.deepEqual(K.todayTotal(entries, now), { given: 0.3, received: 100.1 });
});

test('separates natural account questions and daily totals without stripping name words on writes', () => {
  const queries = [
    ['Sharma ji ke khate mein kitna baki hai', 'balance', 'sharma'],
    ['शर्मा जी के खाते में कितना बकाया है', 'balance', 'शर्मा'],
    ['शर्मा जी के खाते मे कितना बकाया है', 'balance', 'शर्मा'],
    ['Sharma ji ke khate ka balance batao', 'balance', 'sharma'],
    ['శర్మ గారి ఖాతాలో ఎంత బాకీ ఉంది', 'balance', 'శర్మ'],
    ['aaj ka total kitna hai', 'total', ''],
    ['आज का टोटल कितना है', 'total', ''],
    ['ఈరోజు మొత్తం ఎంత', 'total', ''],
    ['What is Ravi’s total balance today?', 'balance', 'ravi'],
    ['Balance for Ravi Batao?', 'balance', 'ravibatao'],
    ['Khate ji paid 100', 'pay', 'khate']
  ];
  for (const [transcript, intent, key] of queries) {
    const parsed = K.parse(transcript);
    assert.equal(parsed.intent, intent, transcript);
    assert.equal(K.key(parsed.name), key, transcript);
    if (intent !== 'pay') assert.equal(parsed.amount, null, transcript);
  }
});

test('recognizes a completed return of money without guessing when the speaker hesitates', () => {
  for (const [text, key] of [
    ['शर्मा जी ने सौ रुपये वापस किए', 'शर्मा'],
    ['शर्मा जी ने ₹100 वापस कर दिए', 'शर्मा'],
    ['शर्मा जी ने ₹100 वापस की है', 'शर्मा'],
    ['Sharma ji ne 100 rupaye wapas kiye', 'sharma'],
    ['Sharma ji ne 100 vaapas kiye', 'sharma'],
    ['Wapas ji paid 100', 'wapas']
  ]) {
    const result = K.parse(text);
    assert.equal(result.explicitIntent, 'pay', text);
    assert.equal(K.key(result.name), key, text);
    assert.equal(result.amount, 100, text);
  }
  for (const text of [
    'शर्मा जी ने सौ रुपये वापस नहीं किए',
    'शर्मा जी ने सौ रुपये वापस किए?',
    'क्या शर्मा जी ने 100 रुपये वापस किए',
    'Sharma ji ne 100 wapas kiye kya',
    'शर्मा जी ने ना सौ रुपये वापस किए',
    'Sharma ji ko 100 rupaye wapas kiye',
    'शर्मा जी को ₹100 वापस किए',
    'मैंने शर्मा जी को ₹100 वापस कर दिए',
    'मैने शर्मा जी को ₹100 वापस के लिए',
    'Hum ne 100 rupaye wapas kiye',
    'Ham ne ₹100 wapas kiye',
    'शर्मा जी ने रवि को ₹100 वापस किए',
    'शर्मा जी ने सामान वापस किया',
    'Sharma ji ne 100 rupaye wapas kiye, Ravi took credit 50'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
});

test('keeps punctuation-free Hindi and Telugu transaction questions and negations from creating writes', () => {
  for (const text of [
    'क्या शर्मा जी ने 100 रुपये दिए',
    'शर्मा जी ने 100 रुपये दिए क्या',
    'kya Sharma ji ne 100 rupaye diye',
    'Sharma ji ne 100 rupaye diye kya',
    'శర్మ గారు 100 రూపాయలు ఇచ్చారా',
    'రవి 200 అప్పు తీసుకున్నారా',
    'శర్మ గారికి ౧౦౦ రూపాయలు ఇచ్చారు',
    'రమేష్‌కి 100 రూపాయలు ఇచ్చారు',
    'రమేష్ కు 100 రూపాయలు ఇచ్చారు',
    'शर्मा जी ने ना ₹100 दिये',
    'शर्मा जी ने ₹100 ना दिये',
    'Sharma ji ne na 100 rupaye diye'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
  const balance = K.parse('क्या शर्मा जी का कितना बकाया है');
  assert.equal(balance.intent, 'balance');
  assert.equal(K.key(balance.name), 'शर्मा');
  assert.equal(K.parse('क्या आज का टोटल कितना है').intent, 'total');
  assert.equal(K.parse('Ravi naidu paid 100').intent, 'pay');
  for (const text of [
    'शर्मा जी के खाते में ₹500 उधर लिख दो',
    'Sharma ji ke khate mein 500 udhaar likh do',
    '₹500 उधार शर्मा जी के खाते में लिख दो'
  ]) {
    const sale = K.parse(text);
    assert.equal(sale.intent, 'add', text);
    assert.match(K.key(sale.name), /^(sharma|शर्मा)$/, text);
    assert.equal(sale.amount, 500, text);
  }
  assert.equal(K.parse('Khate ji took ₹500').name, 'Khate Ji');
  assert.equal(K.parse('शर्मा जी से ₹100 मिले').intent, 'pay');
  assert.equal(K.parse('शर्मा जी से ₹100 माइल').explicitIntent, 'pay');
  assert.equal(K.parse('शर्मा जी से 100 माइल').explicitIntent, null);
  assert.equal(K.readAmount('90071992547409.90'), null);
  assert.equal(K.parse('Sharma paid ₹90071992547409.90').invalidAmount, true);
  assert.equal(K.readAmount('0.29'), 0.29);
  assert.equal(K.ledgerAmountsFit([{ amount: 0.003 }]), false);
  assert.equal(K.ledgerAmountsFit([{ amount: 0 }]), true);
  assert.equal(K.ledgerAmountsFit([{ amount: 30000000000000 }]), true);
  assert.equal(K.ledgerAmountsFit([{ amount: 30000000000000 }, { amount: 30000000000000 }]), false);
  const sale = K.parse('రమేష్ గారికి ౩౦౦ రూపాయలు అప్పు రాయండి');
  assert.equal(K.key(sale.name), 'రమేష్');
  assert.equal(sale.intent, 'add');
  assert.equal(K.parse('శర్మ గారు ౧౦౦ రూపాయలు ఇచ్చారు').intent, 'pay');
});

test('recent match compares exact paise and linked accounts without counting old entries', () => {
  const now = 100_000;
  const aliases = new Map([['शर्मा', { key: 'sharma', name: 'Sharma Ji' }]]);
  const proposed = { account: 'sharma', type: 'pay', amount: 100.05 };
  const row = { key: 'शर्मा', type: 'pay', amount: 100.05 };
  const entries = [
    { ...row, ts: now - 60_000 },
    { ...row, amount: 100.04, ts: now - 500 },
    { ...row, ts: now + 100 }
  ];
  assert.equal(K.recentRepeat(entries, aliases, proposed, now), null);
  entries.push({ ...row, ts: now - 100 });
  assert.equal(K.recentRepeat(entries, aliases, proposed, now), '3:99900');
});

test('groups legacy keys and customer names that match object properties', () => {
  const entries = [
    { name: 'రమేష్', key: 'రమేష్‌', type: 'add', amount: 20 },
    { name: 'రమేష్', key: 'రమేష్', type: 'pay', amount: 5 },
    { name: 'Constructor', key: 'constructor', type: 'add', amount: 12 },
    { name: 'Proto', key: '__proto__', type: 'pay', amount: 3 }
  ];
  assert.equal(K.balanceOf(entries, 'రమేష్'), 15);
  assert.equal(K.customerBalances(entries).get('constructor').paise, 1200);
  assert.equal(K.balanceOf(entries, '__proto__'), -3);
});


test('recognizes natural native-script credit and repayment without treating action words as names', () => {
  for (const [text, intent, name, amount] of [
    ['రమేష్ కి 500 రూపాయలు అప్పు రాయి.', 'add', 'రమేష్', 500],
    ['రమేష్‌కి ఐదు వందల రూపాయలు అప్పు రాయి', 'add', 'రమేష్', 500],
    ['రమేష్ గారు 500 రూపాయలు చెల్లించారు', 'pay', 'రమేష్', 500],
    ['రమేష్ 500 రూపాయలు తిరిగి ఇచ్చాడు', 'pay', 'రమేష్', 500],
    ['రమేష్ పదకొండు రూపాయలు ఇచ్చాడు', 'pay', 'రమేష్', 11],
    ['रमेश ने पैंतालीस रुपये दिए', 'pay', 'रमेश', 45],
    ['रमेश ने एक सौ छियासी रुपये चुकाए', 'pay', 'रमेश', 186],
    ['रमेश ने अड़तालीस रुपये चुकाए', 'pay', 'रमेश', 48],
    ['रमेश ने अट्ठानवे रुपये दिए', 'pay', 'रमेश', 98]
  ]) {
    const p = K.parse(text);
    assert.equal(p.explicitIntent, intent, text);
    assert.equal(K.key(p.name), name, text);
    assert.equal(p.amount, amount, text);
    assert.equal(K.canSaveImmediately(text, p.name, intent), true, text);
  }
});

test('new repayment vocabulary preserves negation, question and refund safeguards', () => {
  for (const text of [
    'రమేష్ 500 రూపాయలు చెల్లించలేదు',
    'రమేష్ 500 రూపాయలు చెల్లించారా',
    'రమేష్ 500 రూపాయలు చెల్లించాడా',
    'రమేష్ కు 500 రూపాయలు చెల్లించారు',
    'क्या रमेश ने पैंतालीस रुपये चुकाए',
    'रमेश ने पैंतालीस रुपये नहीं चुकाए'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
  for (const text of ['Ravi paid 10.999 rupees', 'Ravi paid 100 or 200', 'Ravi paid', 'Ravi paid 0']) {
    const p = K.parse(text);
    assert.equal(K.canSaveImmediately(text, p.name, 'pay'), false, text);
  }
  assert.equal(K.canSaveImmediately('Ravi paid 100', 'Other', 'pay'), false);
});

test('all-account questions are distinct from customer balance and daily totals', () => {
  for (const text of ['total outstanding', 'How much is outstanding in total?', 'What is the total due?', 'सबका कितना बाकी है?', 'sab milake kitna baaki hai?', 'అందరి బాకీ ఎంత?', 'మొత్తం బాకీ ఎంత?']) {
    const p = K.parse(text);
    assert.equal(p.intent, 'outstanding', text);
    assert.equal(p.name, '', text);
    assert.equal(p.amount, null, text);
  }
  assert.equal(K.parse('What is Ravi’s total balance today?').intent, 'balance');
  assert.equal(K.parse('aaj ka total').intent, 'total');
  assert.equal(K.parse('Ravi paid 100').intent, 'pay');
});

test('outstanding totals separate advances across customers and group linked names', () => {
  const aliases = new Map([['रवि', { key: 'ravi', name: 'Ravi' }]]);
  const entries = [
    { key: 'ravi', name: 'Ravi', type: 'add', amount: 300.05 },
    { key: 'रवि', name: 'रवि', type: 'pay', amount: 100.01 },
    { key: 'meera', name: 'Meera', type: 'pay', amount: 50 },
    { key: 'zero', name: 'Zero', type: 'add', amount: 0 }
  ];
  assert.deepEqual(K.outstandingTotals(entries, aliases), { due: 200.04, advance: 50, dueAccounts: 1, advanceAccounts: 1 });
  assert.deepEqual(K.outstandingTotals([]), { due: 0, advance: 0, dueAccounts: 0, advanceAccounts: 0 });
});

test('conventional spoken Indian money fractions retain the correct amount and customer', () => {
  for (const [text, amount] of [
    ['Ravi paid sawa sau rupees', 125], ['Ravi paid paune do sau', 175],
    ['Ravi paid saadhe teen sau', 350], ['Ravi paid saade chaar hazaar', 4500],
    ['Ravi paid सवा सौ रुपये', 125], ['Ravi paid पौने दो सौ रुपये', 175],
    ['Ravi paid साढ़े तीन हज़ार रुपये', 3500]
  ]) {
    const p = K.parse(text);
    assert.equal(p.intent, 'pay', text);
    assert.equal(p.name, 'Ravi', text);
    assert.equal(p.amount, amount, text);
    assert.equal(K.canSaveImmediately(text, p.name, p.intent), true, text);
  }
  for (const text of ['Ravi paid sawa 300', 'Ravi paid -sawa sau', 'Ravi paid sawa sau or 200', 'Ravi paid sawa sau and 300']) {
    const p = K.parse(text);
    assert.equal(p.amount, null, text);
    assert.equal(K.canSaveImmediately(text, p.name, 'pay'), false, text);
  }
  assert.equal(K.parse('Sawa paid 100').name, 'Sawa');
  assert.equal(K.revisedAmount('change amount to paune do sau'), 175);
});

test('payment method suffixes and English auxiliaries do not become customer names', () => {
  for (const text of ['Ravi paid 100 in cash', 'Ravi paid 100 via UPI', 'Ravi paid 100 by card', 'Ravi has paid ₹100']) {
    const p = K.parse(text);
    assert.equal(p.intent, 'pay', text);
    assert.equal(p.name, 'Ravi', text);
    assert.equal(p.amount, 100, text);
  }
  assert.equal(K.parse('Cash paid 100').name, 'Cash');
  assert.equal(K.parse('UPI paid 100').name, 'Upi');
  assert.equal(K.parse('Ravi Cash paid 100').name, 'Ravi Cash');
});

test('rejects ambiguous financial directions, non-INR amounts and unsupported transaction dates (500 adversarial cases)', () => {
  const names = ['Ravi', 'Sharma ji', 'Meera', 'रवि', 'రమేష్'];
  const amounts = ['1', '12.50', '₹99', '100', '1,000', '1,25,000', 'दो सौ', 'five hundred', '౨౫౦', 'paune do sau'];
  const patterns = [
    (n,a) => n + ' paid ' + a + ' to Anil',
    (n,a) => n + ' gave ' + a + ' to Anil',
    (n,a) => n + ' paid ' + a + ' for Anil',
    (n,a) => n + ' paid ' + a + ' right',
    (n,a) => n + ' paid ' + a + ' yesterday',
    (n,a) => n + ' paid ' + a + ' tomorrow',
    (n,a) => n + ' paid ' + a + ' dollars',
    (n,a) => n + ' paid ' + a + ' paise',
    (n,a) => n + ' paid ' + a + ' USD',
    (n,a) => n + ' paid ' + a + ' percent'
  ];
  for (const name of names) for (const amount of amounts) for (const pattern of patterns) {
    const command = pattern(name, amount);
    const parsed = K.parse(command);
    assert.equal(parsed.intent, 'blocked', command);
    assert.equal(K.canSaveImmediately(command, parsed.name, 'pay'), false, command);
  }
});

test('unsupported numeric formats are blocked and ordinary incoming INR remains valid', () => {
  for (const text of ['Ravi paid $100', 'Ravi paid 1e3', 'Ravi paid 1/2', 'Ravi paid 50%', 'Ravi paid 100 euros', 'Yesterday Ravi took 500', 'Ravi paid 100 last week', 'రమేష్ 500 ఇచ్చాడు నిన్న']) {
    assert.equal(K.parse(text).intent, 'blocked', text);
  }
  for (const [text, expected] of [
    ['Ravi paid 100 today', 'Ravi'], ['Ravi paid 100 in cash', 'Ravi'],
    ['I received 100 from Ravi', 'Ravi'], ['Record repayment of 100 for Ravi', 'Ravi'],
    ['Dollar paid 100', 'Dollar'], ['Right paid 100', 'Right']
  ]) {
    const p = K.parse(text);
    assert.equal(p.intent, 'pay', text);
    assert.equal(p.name, expected, text);
    assert.equal(p.amount, 100, text);
  }
});

test('full settlement commands are explicit, amount-free and distinct from ordinary payments', () => {
  for (const [text, name] of [
    ['Settle balance for Ravi', 'Ravi'],
    ['Settle the full balance for Sharma ji', 'Sharma Ji'],
    ['रवि का पूरा बकाया जमा करें', 'रवि'],
    ['రవి పూర్తి బాకీ చెల్లింపు నమోదు చేయండి', 'రవి']
  ]) {
    const p = K.parse(text);
    assert.equal(p.intent, 'settle', text);
    assert.equal(p.name, name, text);
    assert.equal(p.amount, null, text);
    assert.equal(K.canSaveImmediately(text, name, 'pay'), false, text);
  }
  for (const text of ['settle balance for Ravi?', 'settle balance for Ravi and Meera',
    'settle balance for Ravi 500', 'settle balance for him', 'settle balance for Ravi yesterday']) {
    assert.equal(K.parse(text).intent, 'blocked', text);
  }
  assert.equal(K.parse('Ravi paid 500').intent, 'pay');
});

test('trailing payment context and amount emphasis do not create false accounts', () => {
  const commands = [
    ['Ravi paid 100 with UPI', 'pay'], ['Ravi paid 100 rupees cash', 'pay'],
    ['Ravi paid 100 via UPI today', 'pay'], ['Ravi paid 100 rupees in cash today', 'pay'],
    ['Ravi paid 100 online', 'pay'], ['Ravi paid 100 rupees only', 'pay'],
    ['Ravi paid only 100 rupees', 'pay'], ['Ravi paid only ₹100', 'pay'],
    ['Ravi took 100 credit only', 'add']
  ];
  for (const [text, intent] of commands) {
    const p = K.parse(text);
    assert.equal(p.intent, intent, text);
    assert.equal(p.name, 'Ravi', text);
    assert.equal(p.amount, 100, text);
    assert.equal(K.canSaveImmediately(text, p.name, intent), true, text);
  }
  for (const text of ['Ravi paid 100 rupees plus GST', 'Ravi paid 100 after discount',
    'Ravi paid 100 rupees on Monday', 'Ravi paid 100 rupees last Monday', 'Ravi paid 100 this morning']) {
    assert.equal(K.parse(text).intent, 'blocked', text);
  }
  assert.equal(K.parse('Cash paid 100').name, 'Cash');
  assert.equal(K.parse('Only paid 100').name, 'Only');
});

test('integer-paise totals match a BigInt reference across a deterministic 2,000-entry stress ledger', () => {
  let seed = 20261129;
  const random = limit => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed % limit; };
  const entries = [], expected = new Map();
  const links = new Map([['रवि', { key: 'ravi', name: 'Ravi' }], ['రవి', { key: 'ravi', name: 'Ravi' }]]);
  const names = ['ravi', 'रवि', 'రవి', 'meera', 'sharma', 'anil', 'priya'];
  for (let i = 0; i < 2000; i++) {
    const name = names[random(names.length)];
    const paise = random(200000) + 1;
    const type = random(7) < 3 ? 'pay' : 'add';
    entries.push({ key: name, name, type, amount: paise / 100 });
    const account = links.get(name)?.key ?? name;
    expected.set(account, (expected.get(account) ?? 0n) + BigInt(type === 'add' ? paise : -paise));
  }
  assert.equal(K.ledgerAmountsFit(entries), true);
  const balances = K.customerBalances(entries, links);
  for (const [key, value] of expected) assert.equal(balances.get(key).paise, Number(value), key);
  const due = [...expected.values()].filter(value => value > 0n).reduce((a,b) => a+b, 0n);
  const advance = [...expected.values()].filter(value => value < 0n).reduce((a,b) => a-b, 0n);
  const totals = K.outstandingTotals(entries, links);
  assert.equal(totals.due, Number(due) / 100);
  assert.equal(totals.advance, Number(advance) / 100);
});

test('read-only calendar report intents are explicit and multilingual',()=>{
  for(const [command,period] of [
    ["yesterday's total?",'yesterday'],['weekly total','week'],['last 7 days total','week'],
    ['this month total','month'],['कल का कुल हिसाब','yesterday'],
    ['बीते सात दिनों का कुल हिसाब','week'],['इस महीने का कुल हिसाब','month'],
    ['నిన్నటి మొత్తం','yesterday'],['గత ఏడు రోజుల మొత్తం','week'],['ఈ నెల మొత్తం','month']
  ]) {
    const p=K.parse(command);assert.equal(p.intent,'report:'+period,command);
    assert.equal(p.amount,null);assert.equal(p.name,'');
    assert.equal(K.canSaveImmediately(command,'','add'),false);
  }
  assert.equal(K.parse('Ravi paid 100 yesterday').intent,'blocked');
});
test('period reports use exact paise and exclusive local calendar boundaries',()=>{
  const now=new Date(2026,11,2,12);
  const entry=(day,amount,type='add')=>({ts:+day,amount,type});
  const rows=[entry(new Date(2026,10,25,23,59),999),entry(new Date(2026,10,26),.1),
    entry(new Date(2026,11,1),.2),entry(new Date(2026,11,1,23,59),.3,'pay'),
    entry(new Date(2026,11,2),.4),entry(new Date(2026,11,3),999)];
  const week=K.periodTotals(rows,'week',now),month=K.periodTotals(rows,'month',now),yesterday=K.periodTotals(rows,'yesterday',now);
  assert.deepEqual(week,{given:.7,received:.3,count:4,start:+new Date(2026,10,26),end:+new Date(2026,11,3)});
  assert.deepEqual(month,{given:.6,received:.3,count:3,start:+new Date(2026,11,1),end:+new Date(2026,11,3)});
  assert.deepEqual(yesterday,{given:.2,received:.3,count:2,start:+new Date(2026,11,1),end:+new Date(2026,11,2)});
  const year=K.periodTotals([],'yesterday',new Date(2027,0,1));
  assert.equal(year.start,+new Date(2026,11,31));
  const leap=K.periodTotals([],'yesterday',new Date(2028,2,1));
  assert.equal(leap.start,+new Date(2028,1,29));
});

test('reminder intents are explicit, read-only and reject ambiguous recipients',()=>{
  for(const [text,name] of [['prepare payment reminder for Ravi','Ravi'],['Ravi ko reminder bhejo','Ravi'],['रवि को भुगतान की याद दिलाएँ','रवि'],['రవి కి చెల్లింపు గుర్తు చేయండి','రవి']]){
    const p=K.parse(text);assert.equal(p.intent,'reminder',text);assert.equal(p.name,name,text);assert.equal(p.amount,null);
    assert.equal(K.canSaveImmediately(text,name,'pay'),false);
  }
  for(const text of ['prepare reminder for Ravi and Meera','prepare reminder for him','prepare reminder for Ravi 500'])
    assert.equal(K.parse(text).intent,'blocked',text);
});
test('goods quantities never become currency amounts or guessed ledger entries',()=>{
  for(const text of ['Ravi took 2 kg rice','Ravi took two kilos rice','Ravi took 2kg rice','Ravi took 2 kg rice 100 rupees','रवि ने दो किलो चावल लिए','రవి 2 కిలో బియ్యం తీసుకున్నాడు']){
    assert.equal(K.parse(text).intent,'blocked',text);
  }
  assert.equal(K.parse('Ravi took 100 rupees').amount,100);
});

test('previous month is a distinct calendar report; unsupported historical ranges are refused',()=>{
  for(const phrase of ['last month total','previous month total','total for last month','पिछले महीने का कुल हिसाब','గత నెల మొత్తం'])
    assert.equal(K.parse(phrase).intent,'report:previousMonth',phrase);
  for(const phrase of ['last year total','last week total','this week total','last month Ravi balance','yesterday total credit'])
    assert.equal(K.parse(phrase).intent,'blocked',phrase);
  const e=(y,m,d,amount,type='add')=>({ts:+new Date(y,m,d),amount,type});
  const rows=[e(2026,10,30,999),e(2026,11,1,0.1),e(2026,11,31,0.2),e(2026,11,31,0.15,'pay'),e(2027,0,1,999)];
  assert.deepEqual(K.periodTotals(rows,'previousMonth',new Date(2027,0,7)),{given:0.3,received:0.15,count:3,start:+new Date(2026,11,1),end:+new Date(2027,0,1)});
  const leap=K.periodTotals([],'previousMonth',new Date(2028,2,1));
  assert.equal(leap.start,+new Date(2028,1,1));assert.equal(leap.end,+new Date(2028,2,1));
});

test('joined Telugu hundreds, thousands and lakh words retain exact amounts and account names',()=>{
  for(const [command,amount] of [
    ['రమేష్ కి రెండువందల యాభై రూపాయలు అప్పు రాయి',250],
    ['రమేష్ కి మూడొందల యాభై రూపాయలు అప్పు రాయి',350],
    ['రమేష్ కి నూట యాభై రూపాయలు అప్పు రాయి',150],
    ['రమేష్ కి రెండువేల మూడు వందల రూపాయలు అప్పు రాయి',2300],
    ['రమేష్ కి రెండులక్షల రూపాయలు అప్పు రాయి',200000],
    ['Ramesh ki rendu vandala yabai rupayalu appu rayi',250]
  ]) {
    const p=K.parse(command);assert.equal(p.intent,'add',command);assert.equal(p.amount,amount,command);
    assert.equal(K.key(p.name),command.startsWith('Ramesh')?'ramesh':'రమేష్',command);
  }
  for(const command of ['Ramesh garu 250 kattaru','Ramesh 250 rupayalu tirigi ichadu']){
    const p=K.parse(command);assert.equal(p.intent,'pay',command);assert.equal(K.key(p.name),'ramesh',command);assert.equal(p.amount,250,command);
  }
  assert.equal(K.key(K.parse('రమేష్ గారి బాకీ ఎంత ఉంది').name),K.key('రమేష్'));
  assert.equal(K.key('రమేష్ గారి'),'రమేష్గారి'); // Preserve historical storage keys.
  assert.equal(K.parse('రమేష్ కి -రెండువందలు రూపాయలు అప్పు రాయి').amount,null);
});
test('daily customer payment and credit questions never return an outstanding balance',()=>{
  for(const text of ['how much did Ravi pay today','Ravi paid how much today','Ravi ne aaj kitna diya','रवि ने आज कितने रुपये दिए','రవి ఈరోజు ఎంత చెల్లించాడు'])
    assert.equal(K.parse(text).intent,'customer:paymentsToday',text);
  for(const text of ['how much did Ravi borrow today','Ravi borrowed how much today','रवि ने आज कितना उधार लिया','రవి ఈరోజు ఎంత అప్పు తీసుకున్నాడు'])
    assert.equal(K.parse(text).intent,'customer:creditToday',text);
  for(const text of ['Ravi ne kitna diya','Ravi owes 250 more','Ravi returned 250','how much did Ravi and Meera pay today'])
    assert.equal(K.parse(text).intent,'blocked',text);
  assert.equal(K.parse('how much does Ravi owe').intent,'balance');
});

test('explicit bought-on-credit phrases and Tenglish baki queries retain only the account name',()=>{
  for(const text of ['Ravi bought goods worth 250 on credit','Ravi bought ₹250 on credit']){
    const p=K.parse(text);assert.equal(p.intent,'add');assert.equal(K.key(p.name),'ravi');assert.equal(p.amount,250);
    assert.equal(K.canSaveImmediately(text,p.name,p.intent),false);
  }
  for(const text of ['Ravi garu entha baki','Ravi garu baki entha']){
    const p=K.parse(text);assert.equal(p.intent,'balance');assert.equal(K.key(p.name),'ravi');
  }
  assert.equal(K.parse('Ravi bought 2 kg rice on credit').intent,'blocked');
});

test('refuses unsupported arithmetic, abbreviations and ambiguous payment context',()=>{
  for(const command of ['Ravi paid 100 next week','Ravi paid 100 twice','Ravi paid 100 each','Ravi paid 100 then Meera','Ravi paid 100 refund','Ravi paid 100 on behalf of Meera','Ravi paid 100 correct','Ravi paid 100 K','Ravi paid 100k','Ravi paid 1e3','Ravi paid 100+50','Ravi paid 100-50','Ravi paid 100 × 2','रवि ने १००+५० रुपये दिए','రవి ౧౦౦-౫౦ రూపాయలు ఇచ్చాడు']){
    const p=K.parse(command);assert.equal(p.intent,'blocked',command);
    assert.equal(K.canSaveImmediately(command,p.name,'pay'),false,command);
  }
  assert.equal(K.parse('100+50',{expectingAmount:true}).intent,'blocked');
});
test('explicit advance payments and polite suffixes preserve the named account',()=>{
  for(const command of ['Ravi paid 100 in advance','Ravi paid 100 thanks','Ravi paid 100 rupees thank you']){
    const p=K.parse(command);assert.equal(p.intent,'pay',command);
    assert.equal(K.key(p.name),'ravi',command);assert.equal(p.amount,100,command);
  }
  const p=K.parse('Next paid 100');assert.equal(K.key(p.name),'next');
});

test('FIFO aging reconciles exact dues, advances, aliases, date boundaries and future-dated records',()=>{
  const now=new Date(2026,10,29,12),at=age=>+new Date(2026,10,29-age);
  const e=(name,type,amount,age)=>({name,key:K.key(name),type,amount,ts:at(age)});
  const entries=[e('Ravi','add',100.25,95),e('Ravi','add',200.1,31),e('Ravi','add',50,7),e('Ravi','pay',120.15,1),e('Ravi alias','add',10,8),e('Meera','pay',500,100),e('Meera','add',350,60),e('Nila','add',10,91),e('Nila','add',20,-1),e('Nila','add',1,30)];
  const aliases=new Map([['ravialias',{alias:'Ravi alias',name:'Ravi',key:'ravi'}]]);
  const before=JSON.stringify(entries),r=K.creditAging(entries,aliases,now);
  assert.deepEqual(r.buckets,[5000,1100,18020,1000,2000]);
  assert.equal(r.byAccount.get('ravi').oldestDays,31);
  assert.equal(r.byAccount.has('meera'),false);
  assert.equal(r.buckets.reduce((a,b)=>a+b,0),Math.round(K.outstandingTotals(entries,aliases).due*100));
  assert.deepEqual(K.creditAging(entries.slice().reverse(),aliases,now).buckets,r.buckets);
  assert.equal(JSON.stringify(entries),before);
  for(const command of ['credit aging report','बकाया की उम्र','బాకీ వయస్సు నివేదిక'])assert.equal(K.parse(command).intent,'aging');
});
test('aging allocation reconciles with account totals across seeded mixed ledgers',()=>{
  let seed=2893;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
  const now=new Date(2026,10,29);
  const entries=Array.from({length:1500},()=>{const key='c'+random(37);return {key,name:key,type:random(3)?'add':'pay',amount:(random(100000)+1)/100,ts:+new Date(2026,10,29-random(180))};});
  const r=K.creditAging(entries,new Map(),now);
  for(const [key,customer] of K.customerBalances(entries)){
    const sum=r.byAccount.get(key)?.buckets.reduce((a,b)=>a+b,0)??0;
    assert.equal(sum,Math.max(customer.paise,0),key);
  }
  assert.equal(r.buckets.reduce((a,b)=>a+b,0),Math.round(K.outstandingTotals(entries).due*100));
});

test('UTF-8 storage measurement counts multilingual and malformed Unicode exactly',()=>{
  for(const [s,size] of [['',0],['Ravi',4],['₹',3],['రవి',9],['रवि',9],['😀',4],['\ud800',3],['a😀₹',8]])assert.equal(K.utf8Size(s),size,s);
});

test('question and foreign-unit punctuation cannot revise a draft amount',()=>{
  for(const command of ['change amount to 100?','change amount to 100？','మొత్తం మార్చి ౧౦౦?','राशि बदलकर सौ कर दो?','change amount to $100','change amount to 100%'])
    assert.equal(K.revisedAmount(command),null,command);
  assert.equal(K.revisedAmount('change amount to ₹100.'),100);
});

test('period position reconciles corrected and linked account dues separately from advances',()=>{
  const row=(name,type,amount,month,day)=>({name,key:K.key(name),type,amount,ts:+new Date(2026,month,day)});
  const rows=[row('Ravi','add',100.01,9,31),row('Meera','pay',200,9,30),row('Ravi alias','pay',60.01,10,1),row('Meera','add',50,10,2),row('Nila','add',25.5,10,29),row('Nila','pay',5,11,1)];
  const links=new Map([['ravialias',{alias:'Ravi alias',name:'Ravi',key:'ravi'}]]);
  const now=new Date(2026,10,29),p=K.periodPosition(rows,links,'month',now);
  assert.deepEqual(p,{opening:{due:10001,advance:20000,net:-9999},closing:{due:6550,advance:15000,net:-8450},netChange:1549});
  const totals=K.periodTotals(rows,'month',now);
  assert.equal(p.netChange,Math.round(totals.given*100)-Math.round(totals.received*100));
  assert.deepEqual(K.periodPosition(rows.slice().reverse(),links,'month',now),p);
  const zero=K.periodPosition([],links,'month',now);
  assert.deepEqual(zero,{opening:{due:0,advance:0,net:0},closing:{due:0,advance:0,net:0},netChange:0});
});

test('daily report includes idle days and reconciles exact paise across month boundaries',()=>{
  const at=(month,day,hour=0)=>+new Date(2026,month,day,hour);
  const rows=[{ts:at(9,31,23),type:'add',amount:0.29},{ts:at(10,1),type:'pay',amount:0.1},{ts:at(10,1,23),type:'add',amount:0.2},{ts:at(10,3),type:'pay',amount:0.11},{ts:at(10,4),type:'add',amount:999}];
  const now=new Date(2026,10,3,12);
  const days=K.dailyPeriod(rows,'month',now);
  assert.deepEqual(days.map(({date,given,received,count})=>({date,given,received,count})),[
    {date:'2026-11-01',given:20,received:10,count:2},
    {date:'2026-11-02',given:0,received:0,count:0},
    {date:'2026-11-03',given:0,received:11,count:1}]);
  const totals=K.periodTotals(rows,'month',now);
  assert.equal(days.reduce((s,d)=>s+d.given,0),Math.round(totals.given*100));
  assert.equal(days.reduce((s,d)=>s+d.received,0),Math.round(totals.received*100));
  assert.equal(days.reduce((s,d)=>s+d.count,0),totals.count);
  assert.equal(K.dailyPeriod([], 'previousMonth',new Date(2028,2,1)).length,29);
  assert.deepEqual(K.dailyPeriod(rows,'week',now).map(d=>d.date),['2026-10-28','2026-10-29','2026-10-30','2026-10-31','2026-11-01','2026-11-02','2026-11-03']);
  assert.equal(K.dailyPeriodCsv(rows,'month',now),'Local date,Credit given (INR),Repayments (INR),Transactions\r\n2026-11-01,0.20,0.10,2\r\n2026-11-02,0.00,0.00,0\r\n2026-11-03,0.00,0.11,1\r\n');
});

test('bounded single-instruction input rejects hidden controls and separated customer fragments',()=>{
  for(const q of ['Ravi paid 100; Meera','Ravi paid 100. Meera','Ravi paid 100\nMeera','Ravi paid 100, Meera','Ravi paid 100 (Meera)','Ravi paid 100 / Meera','Ravi paid 100\u202e','Ravi paid 100 '+'x'.repeat(2048)]){
    assert.equal(K.parse(q).intent,'blocked',q.slice(0,80));
    assert.equal(K.canSaveImmediately(q,'Ravi','pay'),false);
  }
  for(const q of ['Ravi paid 1,25,000.50','Ravi paid 100.','Ravi paid 100, thanks','Ravi paid 100, thank you','శర్మ గారికి 300 అప్పు రాయి']){
    const p=K.parse(q);assert.ok(['pay','add'].includes(p.intent),q);assert.ok(p.amount>0,q);
  }
  assert.equal(K.parse(null).intent,'blocked');
  assert.equal(K.revisedAmount('change amount to 100\nMeera'),undefined);
});
