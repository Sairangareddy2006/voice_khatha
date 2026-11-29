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
    ['Sharma ji paid 50 paise', 'pay', 0.5],
    ['Sharma ji paid twelve rupees and fifty paise', 'pay', 12.5],
    ['Sharma ji paid ₹12 and 50 paise', 'pay', 12.5],
    ['Sharma ji paid 12 rupees and 0 paise', 'pay', 12],
    ['I received 50 paise from Sharma ji', 'pay', 0.5],
    ['I collected 60 rupees from Sharma ji', 'pay', 60],
    ['Sharma ji ka 60 rupees received', 'pay', 60],
    ['I received ₹60 cash from Sharma ji', 'pay', 60],
    ['We received ₹60 in cash from Sharma ji', 'pay', 60],
    ['I received ₹60 by UPI from Sharma ji', 'pay', 60],
    ['Sharma ji repaid ₹60 by UPI', 'pay', 60],
    ['Sharma ji repaid 60 by UPI', 'pay', 60],
    ['Sharma ji repaid 60 in cash', 'pay', 60],
    ['Sharma ji paid ₹60 by UPI', 'pay', 60],
    ['Sharma ji paid only ₹60 via UPI today', 'pay', 60],
    ['Sharma ji gave ₹60 in cash', 'pay', 60],
    ['Sharma ji paid ₹60 to us', 'pay', 60],
    ['Sharma ji paid ₹60 via UPI to me today', 'pay', 60],
    ['Sharma ji repaid ₹60 to the shop', 'pay', 60],
    ['Sharma ji paid twelve rupees and fifty paise cash', 'pay', 12.5],
    ['Sharma ji paid only ₹60', 'pay', 60],
    ['Sharma ji paid 60 rupees only', 'pay', 60],
    ['Sharma ji paid zero point five rupees', 'pay', 0.5],
    ['Sharma ji repaid twelve point five six rupees', 'pay', 12.56],
    ['Sharma ji paid 12 point 50 rupees', 'pay', 12.5],
    ['I received one hundred and fifty point two nine rupees from Sharma ji', 'pay', 150.29],
    ['Sharma ji returned ₹60 in cash to me', 'pay', 60],
    ['Sharma ji repaid ₹300/−.', 'pay', 300]
  ]) {
    const result = K.parse(transcript);
    assert.equal(result.intent, intent, transcript);
    assert.equal(result.amount, amount, transcript);
    assert.equal(result.name, 'Sharma Ji', transcript);
  }
  assert.equal(K.parse('Cash ji paid ₹60').name, 'Cash Ji');
  assert.equal(K.parse('Upi ji paid ₹60').name, 'Upi Ji');
  const ambiguousUpi = K.parse('शर्मा जी ने ₹100 यूपीआई से लिए');
  assert.equal(ambiguousUpi.explicitIntent, null);
  assert.equal(ambiguousUpi.name, 'शर्मा जी');
  assert.equal(ambiguousUpi.amount, 100);
  assert.equal(K.parse('शर्मा जी ने ₹100 उधार लिया').explicitIntent, 'add');
  for (const [transcript, name, amount] of [
    ['शर्मा जी ने बारह रुपये और पचास पैसे दिए', 'शर्मा जी', 12.5],
    ['Aaj शर्मा जी का ₹60 received', 'शर्मा जी', 60],
    ['शर्मा जी ने 100 रुपये दे दिए', 'शर्मा जी', 100],
    ['शर्मा जी ने ₹100 डे दिये', 'शर्मा जी', 100],
    ['शर्मा जी ने 100 रुपये दे दिया', 'शर्मा जी', 100],
    ['शर्मा जी ने 100 रुपये चुका दिए', 'शर्मा जी', 100],
    ['शर्मा जी ने 100 रुपये चुकाए', 'शर्मा जी', 100],
    ['शर्मा जी ने एक सौ रुपये यूपीआई से दे दिए', 'शर्मा जी', 100],
    ['शर्मा जी ने UPI से 100 रुपये दिए हैं', 'शर्मा जी', 100],
    ['Sharma ji ne 100 rupaye UPI se diye', 'Sharma Ji', 100],
    ['Sharma ji ne UPI se 100 rupaye diye', 'Sharma Ji', 100],
    ['UPI ji ne 100 rupaye diye', 'Upi Ji', 100],
    ['రమేష్ ౫౦ పైసలు ఇచ్చాడు', 'రమేష్', 0.5]
  ]) {
    const result = K.parse(transcript);
    assert.equal(result.intent, 'pay', transcript);
    assert.equal(result.name, name, transcript);
    assert.equal(result.amount, amount, transcript);
    assert.equal(result.invalidAmount, false, transcript);
  }
  for (const amount of [
    '0 paise', '150 paise', '1.5 paise', '-50 paise', 'minus fifty paise', '₹50 paise',
    '12.50 rupees and 50 paise', '50 paise and 40 rupees', '12 and 50 paise',
    '50 paise and 10 paise', '20 rupees and 50 rupees'
  ]) {
    const parsed = K.parse('Sharma ji paid ' + amount);
    assert.equal(parsed.amount, null, amount);
    assert.equal(parsed.invalidAmount, true, amount);
  }
  assert.equal(K.parse('50 paise', { expectingAmount: true }).amount, 0.5);
  assert.equal(K.revisedAmount('change amount to twelve rupees and fifty paise'), 12.5);
  for (const amount of ['100 and 40', '100 40', '100, 40', '₹100 and forty']) {
    const parsed = K.parse('Sharma paid ' + amount);
    assert.equal(parsed.amount, null, amount);
    assert.equal(parsed.multipleAmounts, true, amount);
  }
  assert.equal(K.parse('Sharma paid one hundred and forty rupees').amount, 140);
  assert.equal(K.parse('Ravi Cash paid ₹100').name, 'Ravi Cash');
  assert.equal(K.parse('Ravi Only paid ₹100').name, 'Ravi Only');
  assert.equal(K.parse('Ravi Point paid ₹100').name, 'Ravi Point');
  assert.equal(K.parse('zero point five', { expectingAmount: true }).amount, 0.5);
  assert.equal(K.revisedAmount('change amount to zero point five'), 0.5);
  for (const amount of [
    'twelve point five six seven', 'minus zero point five', 'twelve point five paise',
    'twelve point five and 40', '12 point', 'zero point zero', 'twelve point five point two'
  ]) {
    const invalid = K.parse('Sharma paid ' + amount);
    assert.equal(invalid.amount, null, amount);
    assert.equal(invalid.invalidAmount, true, amount);
  }
  for (const [text, intent, key, amount] of [
    ['Ramesh gariki 300 appu rayandi', 'add', 'ramesh', 300],
    ['Ramesh ki 300 rupayalu appu rayandi', 'add', 'ramesh', 300],
    ['Ramesh garu 300 rupayalu appu teesukunnadu', 'add', 'ramesh', 300],
    ['Ramesh garu 100 rupayalu iccharu', 'pay', 'ramesh', 100],
    ['రమేష్ గారు 100 రూపాయలు చెల్లించారు', 'pay', 'రమేష్', 100]
  ]) {
    const result = K.parse(text);
    assert.equal(result.explicitIntent, intent, text);
    assert.equal(K.key(result.name), key, text);
    assert.equal(result.amount, amount, text);
    assert.equal(K.canSaveImmediately(text, result.name, result.intent), true, text);
  }
  for (const text of [
    'Ramesh ki 100 rupayalu iccharu', 'Ramesh gariki 100 rupayalu icchadu',
    'Ramesh garu 100 rupayalu icchara', 'రమేష్ గారికి 100 రూపాయలు చెల్లించారు',
    'రమేష్ గారు 100 రూపాయలు చెల్లించారా'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
  assert.equal(K.parse('Anil Gariki paid ₹100').name, 'Anil Gariki');
  assert.equal(K.isSimpleSpokenName('Ramesh Bhai'), true);
  assert.equal(K.isSimpleSpokenName('रमेश भाई'), true);
  assert.equal(K.isSimpleSpokenName('Bhai'), false);
  assert.equal(K.spokenNameKey('Ramesh Bhai'), 'ramesh');
  assert.equal(K.key('Ramesh Bhai'), 'rameshbhai');
  assert.equal(K.parse('डे जी ने ₹100 दिये').name, 'डे जी');
  for (const text of [
    'शर्मा जी ने 300 रुपये उधार लिए',
    'शर्मा जी ने 300 रुपये उधार ले लिये हैं',
    'शर्मा जी ने 300 रुपये उधर ले लिए'
  ]) {
    const p = K.parse(text);
    assert.equal(p.name, 'शर्मा जी', text);
    assert.equal(p.explicitIntent, 'add', text);
    assert.equal(p.amount, 300, text);
    assert.equal(K.canSaveImmediately(text, p.name, p.intent), true, text);
  }
  const recipient = K.parse('शर्मा जी के लिए 300 रुपये उधार');
  assert.equal(K.canSaveImmediately('शर्मा जी के लिए 300 रुपये उधार', recipient.name, recipient.intent), false);
  for (const [text, amount] of [
    ['Sharma Ji bought ₹300 on credit', 300],
    ['Sharma Ji bought goods worth ₹300 on credit', 300],
    ['Sharma Ji took ₹300 worth of goods on credit today', 300],
    ['Sharma Ji took 300 rupees in goods', 300],
    ['Sharma Ji bought on credit', null]
  ]) {
    const parsed = K.parse(text);
    assert.equal(parsed.name, 'Sharma Ji', text);
    assert.equal(parsed.explicitIntent, 'add', text);
    assert.equal(parsed.amount, amount, text);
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
  assert.deepEqual(K.outstandingTotals([
    { name: 'Sharma Ji', key: 'sharma', type: 'add', amount: 300 },
    { name: 'शर्मा जी', key: 'शर्मा', type: 'pay', amount: 100 },
    { name: 'Priya', key: 'priya', type: 'pay', amount: 50.25 }
  ], new Map([['शर्मा', { key: 'sharma', name: 'Sharma Ji' }]])), { due: 200, advance: 50.25, dueAccounts: 1, advanceAccounts: 1 });
});

test('separates natural account questions and daily totals without stripping name words on writes', () => {
  const queries = [
    ['Sharma ji ke khate mein kitna baki hai', 'balance', 'sharma'],
    ['शर्मा जी के खाते में कितना बकाया है', 'balance', 'शर्मा'],
    ['शर्मा जी के खाते मे कितना बकाया है', 'balance', 'शर्मा'],
    ['Sharma ji ke khate ka balance batao', 'balance', 'sharma'],
    ['Sharma ji ka baki batao', 'balance', 'sharma'],
    ['Sharma ji ka baaki boliye', 'balance', 'sharma'],
    ['Sharma ji ka balance bataiye', 'balance', 'sharma'],
    ['Sharma ji ke khate mein kitni baki hai', 'balance', 'sharma'],
    ['Sharma ji ka baki kitna bacha hai', 'balance', 'sharma'],
    ['Ravi Baki balance', 'balance', 'ravibaki'],
    ['శర్మ గారి ఖాతాలో ఎంత బాకీ ఉంది', 'balance', 'శర్మ'],
    ['Ramesh garu entha baki undi', 'balance', 'ramesh'],
    ['Ramesh gari khata lo entha baaki', 'balance', 'ramesh'],
    ['aaj ka total kitna hai', 'total', ''],
    ['आज का टोटल कितना है', 'total', ''],
    ['ఈరోజు మొత్తం ఎంత', 'total', ''],
    ['How much did I collect today?', 'total', ''],
    ['How much did I receive today', 'total', ''],
    ['How much credit did we give today?', 'total', ''],
    ['How much did we sell on credit today?', 'total', ''],
    ['आज कितना जमा हुआ', 'total', ''],
    ['आज कितने पैसे मिले', 'total', ''],
    ['Aaj kitna jama hua', 'total', ''],
    ['Aaj kitne paise mile', 'total', ''],
    ['How much did Sharma Ji pay today?', 'customer-total', 'sharma'],
    ['How much did I collect from Sharma Ji today?', 'customer-total', 'sharma'],
    ['How much did we receive from शर्मा जी today?', 'customer-total', 'शर्मा'],
    ['How much did Sharma Ji pay yesterday?', 'customer-total', 'sharma'],
    ['How much did I collect from Sharma Ji yesterday?', 'customer-total', 'sharma'],
    ['Sharma Ji paid how much yesterday?', 'customer-total', 'sharma'],
    ['How much did we collect yesterday?', 'total', ''],
    ['What was yesterday’s total?', 'total', ''],
    ['How much did Sharma Ji pay?', 'payment-period', 'sharma'],
    ['How much does Sharma Ji still owe?', 'balance', 'sharma'],
    ['How much does Sharma Ji have left to pay?', 'balance', 'sharma'],
    ['total outstanding', 'outstanding', ''],
    ['How much is owed to the shop?', 'outstanding', ''],
    ['Who owes the most?', 'highest-due', ''],
    ['Which customer owes the most?', 'highest-due', ''],
    ['Sabse zyada baaki kiska hai?', 'highest-due', ''],
    ['कुल बकाया कितना है?', 'outstanding', ''],
    ['మొత్తం బాకీ ఎంత', 'outstanding', ''],
    ['What is Ravi’s total balance today?', 'balance', 'ravi'],
    ['Balance for Ravi Batao?', 'balance', 'ravibatao'],
    ['Khate ji paid 100', 'pay', 'khate']
  ];
  for (const [transcript, intent, key] of queries) {
    const parsed = K.parse(transcript);
    assert.equal(parsed.intent, intent, transcript);
    assert.equal(K.key(parsed.name), key, transcript);
    if (intent !== 'pay') assert.equal(parsed.amount, null, transcript);
    if (transcript.includes('yesterday')) assert.equal(parsed.period, 'yesterday', transcript);
  }
});

test('recognizes a completed return of money without guessing when the speaker hesitates', () => {
  for (const [text, key] of [
    ['शर्मा जी ने सौ रुपये वापस किए', 'शर्मा'],
    ['शर्मा जी ने ₹100 वापस कर दिए', 'शर्मा'],
    ['शर्मा जी ने ₹100 वापस की है', 'शर्मा'],
    ['Sharma ji ne 100 rupaye wapas kiye', 'sharma'],
    ['Sharma ji ne 100 vaapas kiye', 'sharma'],
    ['Sharma ji returned 100 rupees', 'sharma'],
    ['Sharma ji returned a hundred rupees to me today', 'sharma'],
    ['Today Sharma ji returned ₹100', 'sharma'],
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
    'Did Sharma return 100 rupees',
    'Sharma returned ₹100?',
    'Sharma returned 100',
    'I returned ₹100 to Sharma',
    'We returned ₹100',
    'Sharma returned ₹100 to Ravi',
    'Sharma returned goods worth ₹100',
    'Sharma returned 100 in cash',
    'I repaid 100 by UPI',
    'Sharma ji ne 100 rupaye wapas kiye, Ravi took credit 50'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
  assert.equal(K.parse('Sharma returned 50 paise').amount, 0.5);
  for (const text of [
    'Sharma ji paid 100 for the items',
    'Sharma paid for the items 100',
    'Sharma gave ₹100 for the items',
    'Sharma paid ₹100 for rice',
    'Sharma paid ₹100 for Ravi',
    'Sharma paid only ₹100 for the items',
    'Sharma paid ₹100 to Priya',
    'Sharma gave ₹100 to Ravi',
    'Sharma repaid ₹100 to another shop',
    'Sharma paid ₹100 to Priya via UPI',
    'I received ₹100 from Sharma for the items',
    'I collected ₹100 from Sharma for the items'
  ]) assert.equal(K.parse(text).intent, 'blocked', text);
  assert.equal(K.parse('Sharma paid ₹100').intent, 'pay');
  assert.equal(K.parse('Record a repayment of ₹100 for Sharma').intent, 'pay');
  assert.equal(K.parse('I collected 100 items from Sharma').explicitIntent, null);
  assert.equal(K.parse('I collected 100 from Sharma').explicitIntent, null);
  assert.equal(K.parse('Sharma ji ka 100 received').explicitIntent, null);
  assert.equal(K.parse('Sharma ji ka 100 items received').explicitIntent, null);
  assert.equal(K.parse('Sharma ji ka ₹100 received?').intent, 'blocked');
});

test('keeps transaction questions, negations and near-completions from creating writes', () => {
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
    'Sharma ji ne na 100 rupaye diye',
    'Sharma ji ne 100 rupaye nhi diye',
    'Sharma ji ko 100 rupaye UPI se diye',
    'क्या शर्मा जी ने 100 रुपये यूपीआई से दिए',
    'Sharma almost paid ₹100',
    'Sharma nearly took ₹300',
    'Sharma paid almost ₹100'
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
    (n,a) => n + ' paid ' + a + ' cents',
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
