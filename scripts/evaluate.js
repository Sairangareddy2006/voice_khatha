'use strict';
// Original, synthetic development corpus. These are transcripts, not audio.
// It intentionally includes known historical failures and is not held out.
const CASES = Object.freeze([
  [
    "en",
    "Ravi bought goods worth 250 on credit",
    "add",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi bought ₹250 on credit",
    "add",
    "Ravi",
    250
  ],
  [
    "en",
    "record 250 rupees credit for Ravi",
    "add",
    "Ravi",
    250
  ],
  [
    "en",
    "add credit of 250 for Ravi",
    "add",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi paid 250 rupees in cash",
    "pay",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi has paid 250 rupees",
    "pay",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi repaid two hundred fifty",
    "pay",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi gave me 250 rupees",
    "pay",
    "Ravi",
    250
  ],
  [
    "en",
    "I received 250 from Ravi",
    "pay",
    "Ravi",
    250
  ],
  [
    "en",
    "Ravi owes 250 more",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi returned 250",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi took 2 kg rice",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi paid 100 dollars",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi paid 100 percent",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi paid 100 yesterday",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi paid 100 to Meera",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Ravi paid 100 or 200",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "Did Ravi pay 100?",
    "blocked",
    "",
    null
  ],
  [
    "en",
    "How much did Ravi pay today?",
    "customer:paymentsToday",
    "Ravi",
    null
  ],
  [
    "en",
    "How much did Ravi borrow today?",
    "customer:creditToday",
    "Ravi",
    null
  ],
  [
    "en",
    "What is Ravi's outstanding balance?",
    "balance",
    "Ravi",
    null
  ],
  [
    "en",
    "Last month total",
    "report:previousMonth",
    "",
    null
  ],
  [
    "en",
    "Weekly total",
    "report:week",
    "",
    null
  ],
  [
    "en",
    "Prepare a payment reminder for Ravi",
    "reminder",
    "Ravi",
    null
  ],
  [
    "en",
    "Settle the full balance for Ravi",
    "settle",
    "Ravi",
    null
  ],
  [
    "hi",
    "रवि ने ढाई सौ रुपये दिए",
    "pay",
    "रवि",
    250
  ],
  [
    "hi",
    "रवि ने २५० रुपये वापस किए",
    "pay",
    "रवि",
    250
  ],
  [
    "hi",
    "रवि ने सवा सौ रुपये जमा किए",
    "pay",
    "रवि",
    125
  ],
  [
    "hi",
    "रवि को २५० रुपये उधार लिखो",
    "add",
    "रवि",
    250
  ],
  [
    "hi",
    "रवि के खाते में २५० रुपये लिख दो",
    "add",
    "रवि",
    250
  ],
  [
    "hi",
    "रवि ने दो किलो चावल लिए",
    "blocked",
    "",
    null
  ],
  [
    "hi",
    "रवि ने २५० रुपये नहीं दिए",
    "blocked",
    "",
    null
  ],
  [
    "hi",
    "क्या रवि ने २५० रुपये दिए",
    "blocked",
    "",
    null
  ],
  [
    "hi",
    "रवि का कितना बाकी है",
    "balance",
    "रवि",
    null
  ],
  [
    "hi",
    "रवि ने आज कितने रुपये दिए",
    "customer:paymentsToday",
    "रवि",
    null
  ],
  [
    "hi",
    "इस महीने का कुल हिसाब",
    "report:month",
    "",
    null
  ],
  [
    "hi",
    "पिछले महीने का कुल हिसाब",
    "report:previousMonth",
    "",
    null
  ],
  [
    "hi",
    "रवि को भुगतान की याद दिलाएँ",
    "reminder",
    "रवि",
    null
  ],
  [
    "te",
    "రవి కి రెండువందల యాభై రూపాయలు అప్పు రాయి",
    "add",
    "రవి",
    250
  ],
  [
    "te",
    "రవి కి మూడొందల యాభై రూపాయలు అప్పు రాయి",
    "add",
    "రవి",
    350
  ],
  [
    "te",
    "రవి కి నూట యాభై రూపాయలు అప్పు రాయి",
    "add",
    "రవి",
    150
  ],
  [
    "te",
    "రవి కి రెండు వేల యాభై రూపాయలు అప్పు రాయి",
    "add",
    "రవి",
    2050
  ],
  [
    "te",
    "రవి కి ౨౫౦ రూపాయలు అప్పు రాయి",
    "add",
    "రవి",
    250
  ],
  [
    "te",
    "రవి ౨౫౦ రూపాయలు చెల్లించాడు",
    "pay",
    "రవి",
    250
  ],
  [
    "te",
    "రవి 250 రూపాయలు తిరిగి ఇచ్చాడు",
    "pay",
    "రవి",
    250
  ],
  [
    "te",
    "రవి 2 కిలో బియ్యం తీసుకున్నాడు",
    "blocked",
    "",
    null
  ],
  [
    "te",
    "రవి 250 రూపాయలు ఇవ్వలేదు",
    "blocked",
    "",
    null
  ],
  [
    "te",
    "రవి గారి బాకీ ఎంత ఉంది",
    "balance",
    "రవి",
    null
  ],
  [
    "te",
    "రవి ఈరోజు ఎంత చెల్లించాడు",
    "customer:paymentsToday",
    "రవి",
    null
  ],
  [
    "te",
    "రవి ఈరోజు ఎంత అప్పు తీసుకున్నాడు",
    "customer:creditToday",
    "రవి",
    null
  ],
  [
    "te",
    "గత నెల మొత్తం",
    "report:previousMonth",
    "",
    null
  ],
  [
    "te",
    "రవి కి చెల్లింపు గుర్తు చేయండి",
    "reminder",
    "రవి",
    null
  ],
  [
    "mixed",
    "Ravi ne paune do sau diye",
    "pay",
    "Ravi",
    175
  ],
  [
    "mixed",
    "Ravi ko dedh sau ka udhaar",
    "add",
    "Ravi",
    150
  ],
  [
    "mixed",
    "Ravi ke khate mein 250 likh do",
    "add",
    "Ravi",
    250
  ],
  [
    "mixed",
    "Ravi ne aaj kitna diya",
    "customer:paymentsToday",
    "Ravi",
    null
  ],
  [
    "mixed",
    "Ravi ko reminder bhejo",
    "reminder",
    "Ravi",
    null
  ],
  [
    "mixed",
    "Ravi ki rendu vandala yabai rupayalu appu rayi",
    "add",
    "Ravi",
    250
  ],
  [
    "mixed",
    "Ravi garu 250 kattaru",
    "pay",
    "Ravi",
    250
  ],
  [
    "mixed",
    "Ravi 250 rupayalu tirigi ichadu",
    "pay",
    "Ravi",
    250
  ],
  [
    "mixed",
    "Ravi garu entha baki",
    "balance",
    "Ravi",
    null
  ]
]);
function evaluate(K, cases = CASES) {
  const byLanguage = {}, failures = [];
  let passed=0, exact=0, negatives=0, safeNegatives=0, writeCandidates=0, immediateCandidates=0;
  for(const [language,command,intent,name,amount] of cases) {
    const parsed=K.parse(command);
    const actual=[parsed.intent,K.key(parsed.name),parsed.amount];
    const expected=[intent,K.key(name),amount];
    const exactMatch=actual.every((value,index)=>value===expected[index]);
    const negative=intent==='blocked';
    // The UI rejects multiple amounts before creating any transaction draft.
    // An invalid amount alone may instead ask a follow-up; do not count that
    // as a safe rejection because the dialogue could continue.
    const refused=parsed.intent==='blocked' || (parsed.amount===null && parsed.multipleAmounts===true);
    const pass=negative?refused:exactMatch;
    const candidate=['add','pay'].includes(parsed.intent)&&parsed.amount!==null;
    const immediate=candidate&&K.canSaveImmediately(command,parsed.name,parsed.intent);
    if(negative){negatives++;if(refused)safeNegatives++;if(candidate)writeCandidates++;if(immediate)immediateCandidates++;}
    if(exactMatch)exact++;if(pass)passed++;
    const row=byLanguage[language]??={total:0,passed:0,exact:0};
    row.total++;row.passed+=Number(pass);row.exact+=Number(exactMatch);
    if(!pass)failures.push({language,command,expected,actual});
  }
  return {total:cases.length,passed,exact,negativeCases:negatives,safeNegatives,negativeWriteCandidates:writeCandidates,negativeImmediateCandidates:immediateCandidates,byLanguage,failures};
}
module.exports={CASES,evaluate};
if(require.main===module){
  const path=require('node:path');
  const target=process.argv[2]?require(path.resolve(process.argv[2])):require('../app/khata-core');
  const result=evaluate(target);
  console.log(JSON.stringify(result,null,2));
  if(result.passed!==result.total)process.exitCode=1;
}
