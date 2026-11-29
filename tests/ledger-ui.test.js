const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const KhataCore = require('../app/khata-core');
const html = fs.readFileSync(path.join(__dirname, '../app/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

// Run the page's real event handlers with a minimal DOM and a reusable storage map.
function page(storage = new Map(), search = '', SpeechRecognition, KhataBackupCrypto, browserStorage) {
  function element() {
    return {
      textContent: '', value: '', children: [], dataset: {}, options: [], classList: new Set(),
      setAttribute(name, value) { this[name] = value; },
      focus() {},
      replaceChildren() { this.children.length = 0; },
      append(child) { this.children.push(child); },
      insertRow() { const row = element(); this.append(row); return row; },
      insertCell() { const cell = element(); this.append(cell); return cell; },
      querySelector() { return this.summary ??= element(); }
    };
  }
  const nodes = new Map();
  const get = id => {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  };
  get('lang').value = 'en';
  get('manual-kind').options = [element(), element()];
  get('review-kind').options = [element(), element()];
  get('manual-kind').value = 'add';
  let confirmed = false;
  let confirmation;
  let confirmationHook;
  let backupBlob;
  let spoken = '';
  let utterance;
  let voices = [];
  let speechCount = 0, cancels=0;
  let timer;
  let dayTimer;
  let clock;
  const windowEvents = new Map(),documentEvents=new Map();
  const speechEvents = new Map();
  get('mic-cancel').hidden = true;
  get('mic').classList.remove = get('mic').classList.delete.bind(get('mic').classList);
  const context = vm.createContext({
    KhataCore, KhataBackupCrypto, Blob, URLSearchParams,
    Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : [clock ?? Date.now()])); }
      static now() { return clock ?? Date.now(); }
    },
    setTimeout(callback, ms) { timer = { callback, ms }; return timer; },
    clearTimeout(id) { if (timer === id) timer = null; },
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    URL: { createObjectURL(blob) { backupBlob = blob; return 'blob:backup'; } },
    document: { documentElement: {}, hidden:false,getElementById: get, addEventListener(name,fn){documentEvents.set(name,fn);}, createElement: () => ({ ...element(), click() {} }) },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    navigator: { locks: { request: async (_key, callback) => callback() }, storage:browserStorage },
    window: {
      setTimeout(callback, ms) { dayTimer = { callback, ms }; return dayTimer; },
      clearTimeout(id) { if (dayTimer === id) dayTimer = null; },
      addEventListener(name, listener) { windowEvents.set(name, listener); },
      confirm: text => { confirmation = text; confirmationHook?.(); return confirmed; }, SpeechSynthesisUtterance: true,
      location: { search }, SpeechRecognition, isSecureContext: true,
      speechSynthesis: {
        cancel() {cancels++;}, getVoices: () => voices,
        addEventListener(name, listener) { speechEvents.set(name, listener); },
        speak(value) { utterance = value; spoken = value.text; speechCount++; }
      }
    }
  });
  vm.runInContext(script, context);
  return {
    get, storage, handle: text => context.handle(text), timer: () => timer,
    speak: text => context.handle(text, { review: true }),
    spoken: () => spoken,
    spokenVoice: () => utterance?.voice,
    speechCount: () => speechCount, cancellations:()=>cancels,
    setVoices: available => { voices = available; },
    fireVoicesChanged: () => speechEvents.get('voiceschanged')?.(),
    finishReadback: () => utterance?.onend?.(),
    notifyStorage: (key = 'khata', newValue) => windowEvents.get('storage')?.({ key, newValue }),
    confirmation: () => confirmation,
    setClock: date => { clock = +date; },
    dayTimer: () => dayTimer,
    focus: () => windowEvents.get('focus')(),
    visibility:hidden=>{context.document.hidden=hidden;documentEvents.get('visibilitychange')?.();},
    entries: () => {
      const key = new URLSearchParams(search).get('practice') === '1' ? 'khata-practice' : 'khata';
      const data = JSON.parse(storage.get(key) ?? '[]');
      return Array.isArray(data) ? data : data.entries;
    },
    submit: async (name, type, amount) => {
      get('manual-name').value = name;
      get('manual-kind').value = type;
      get('manual-amount').value = amount;
      await get('entry-form').onsubmit({ preventDefault() {} });
    },
    downloaded: async () => backupBlob?.text(),
    backup: async () => { get('export').onclick(); return backupBlob.text(); },
    csv: async () => { get('export-csv').onclick(); return backupBlob.text(); },
    customerCsv: async () => { get('history-csv').onclick(); return backupBlob.text(); },
    restore: text => get('backup-file').onchange({ target: { files: [new Blob([text])] } }),
    link: async (alias, target) => {
      get('alias-name').value = alias;
      get('alias-customer').value = target;
      await get('alias-form').onsubmit({ preventDefault() {} });
    },
    correct: newestIndex => get('history-list').children[newestIndex].children.at(-1).onclick(),
    onConfirm: hook => { confirmationHook = hook; },
    rawBackup: async () => { get('export-raw').onclick(); return backupBlob.text(); },
    allowClear: () => { confirmed = true; }
  };
}

test('saves one clear microphone command while protecting uncertain or duplicate writes', async () => {
  let active;
  class Recognition {
    start() { active = this; }
  }
  const app = page(new Map(), '?practice=1', Recognition);
  const dictate = async transcript => {
    app.get('mic').onclick();
    await active.onresult({ results: [[{ transcript }]] });
  };
  await dictate('Sharma ji took ₹500');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.get('receipt-balance').textContent, '₹500');
  assert.equal(app.entries().length, 1);
  const sale = app.storage.get('khata-practice');

  await dictate('Sharma ji took ₹500');
  assert.match(app.get('review-repeat').textContent, /identical entry/);
  await dictate('confirm');
  assert.equal(app.storage.get('khata-practice'), sale);
  await dictate('discard draft');

  await dictate('Sarma ji took ₹50');
  assert.equal(app.get('review-customers').children[0].textContent, '1. Sharma Ji');
  assert.equal(app.storage.get('khata-practice'), sale);
  await dictate('discard draft');

  await dictate('Sharma ji paid ₹600');
  assert.equal(app.get('review-balance').textContent, 'Advance after save ₹100');
  assert.equal(app.storage.get('khata-practice'), sale);
  await dictate('discard draft');
  await dictate('Ravi paid ₹50');
  assert.equal(app.get('review-account').hidden, false);
  assert.equal(app.storage.get('khata-practice'), sale);
  await dictate('discard draft');

  for (const question of ['क्या शर्मा जी ने ₹100 दिए', 'I gave Sharma ji ₹100', 'Sharma ji ko ₹100 diye']) {
    await dictate(question);
    assert.equal(app.get('review').hidden, true);
    assert.equal(app.storage.get('khata-practice'), sale);
  }
  for (const indirect of [
    'Sharma ji should take ₹500 credit',
    'Sharma ji took ₹500 credit yesterday',
    'Ravi said Sharma ji took ₹500',
    'Sharma ji asked to add ₹500 credit',
    'Last week Sharma ji took ₹500',
    'Last Monday Sharma ji took ₹500',
    'Apparently Sharma ji took ₹500',
    'Ravi claims Sharma ji took ₹500',
    'We took ₹500 credit',
    'Customer took ₹500',
    'Sharma ji owes ₹500',
    'Sharma ji ₹500 credit balance',
    'Sharma ji ₹500 outstanding credit',
    'Sharma ji pay ₹500',
    '- took ₹500',
    'Sri Anil Kumar took ₹500'
  ]) {
    await dictate(indirect);
    assert.equal(app.storage.get('khata-practice'), sale);
    if (!app.get('review').hidden) await dictate('discard draft');
  }
  await dictate('Sharma ji paid ₹100');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.get('receipt-balance').textContent, '₹400');
  assert.equal(app.get('receipt-undo').hidden, false);
  await app.get('receipt-undo').onclick();
  assert.match(app.get('undo-description').textContent, /Sharma Ji.*Repayment.*₹100/);
  assert.equal(app.entries().length, 2);
  await dictate('confirm undo');
  assert.equal(app.entries().length, 1);
  assert.equal(KhataCore.balanceOf(app.entries(), 'sharma'), 500);
  assert.equal(app.storage.has('khata'), false);
  await app.submit('Sri Anil Kumar', 'add', '100');
  await dictate('Sri Anil Kumar took ₹500');
  assert.equal(app.get('review').hidden, true);
  assert.equal(KhataCore.balanceOf(app.entries(), 'srianilkumar'), 600);
  await app.submit('-', 'add', '100');
  const beforePunctuation = app.storage.get('khata-practice');
  await dictate('- took ₹500');
  assert.equal(app.storage.get('khata-practice'), beforePunctuation);
  app.get('review-cancel').onclick();

  await dictate('Sharma ji paid ₹150');
  const otherTab = page(app.storage, '?practice=1');
  await otherTab.submit('Priya', 'add', '200');
  const afterOtherSave = app.storage.get('khata-practice');
  await app.get('receipt-undo').onclick();
  assert.equal(app.get('undo-review').hidden, true);
  assert.match(app.get('msg').textContent, /changed in another tab/i);
  assert.equal(app.storage.get('khata-practice'), afterOtherSave);

  await dictate('Sharma ji paid ₹50');
  await app.get('receipt-undo').onclick();
  assert.match(app.get('undo-description').textContent, /Sharma Ji.*Repayment.*₹50/);
  await otherTab.submit('Meera', 'add', '125');
  const afterReviewRaced = app.storage.get('khata-practice');
  await app.get('undo-confirm').onclick();
  assert.match(app.get('msg').textContent, /changed in another tab/i);
  assert.equal(app.storage.get('khata-practice'), afterReviewRaced);

  const hindi = page(new Map(), '?practice=1', Recognition);
  hindi.get('mic').onclick();
  await active.onresult({ results: [[{ transcript: 'शर्मा जी के खाते में ₹500 उधर लिख दो' }]] });
  assert.equal(hindi.get('review').hidden, true);
  assert.equal(hindi.get('receipt-name').textContent, 'शर्मा जी');
  assert.equal(hindi.get('receipt-balance').textContent, '₹500');
  assert.equal(KhataCore.balanceOf(hindi.entries(), 'शर्मा'), 500);
  hindi.get('mic').onclick();
  await active.onresult({ results: [[{ transcript: 'शर्मा जी से ₹100 माइल' }]] });
  assert.equal(hindi.get('review').hidden, true);
  assert.equal(hindi.get('receipt-balance').textContent, '₹400');

  const english = page(new Map(), '?practice=1', Recognition);
  const englishCommand = async transcript => {
    english.get('mic').onclick();
    await active.onresult({ results: [[{ transcript }]] });
  };
  await englishCommand('Add ₹500 credit for Sharma ji');
  assert.equal(english.get('review').hidden, true);
  assert.equal(english.get('receipt-balance').textContent, '₹500');
  await englishCommand('Record a repayment of ₹100 for Sharma ji');
  assert.equal(english.get('review').hidden, true);
  assert.equal(english.get('receipt-balance').textContent, '₹400');
  await englishCommand('I received ₹50 from Sharma ji');
  assert.equal(english.get('review').hidden, true);
  assert.equal(english.get('receipt-balance').textContent, '₹350');
  const beforeAmbiguity = english.storage.get('khata-practice');
  for (const text of [
    'Record a repayment of 100 or 200 for Sharma ji',
    'Ravi said add ₹100 credit for Sharma ji',
    'Add ₹50 credit for him',
    'Record ₹500 repayment for Sharma ji',
    'I gave Sharma ji ₹100',
    'Did I receive ₹100 from Sharma ji',
    'Received ₹100 for Sharma ji',
    'Received ₹50 or ₹100 from Sharma ji'
  ]) {
    await englishCommand(text);
    assert.equal(english.storage.get('khata-practice'), beforeAmbiguity);
    if (!english.get('review').hidden) await englishCommand('discard draft');
  }

  const telugu = page(new Map(), '?practice=1', Recognition);
  const teluguCommand = async transcript => {
    telugu.get('mic').onclick();
    await active.onresult({ results: [[{ transcript }]] });
  };
  await teluguCommand('శర్మ గారికి ౩౦౦ రూపాయలు అప్పు రాయండి');
  const teluguSale = telugu.storage.get('khata-practice');
  await teluguCommand('శర్మ గారికి ౧౦౦ రూపాయలు ఇచ్చారు');
  assert.equal(telugu.get('review').hidden, true);
  assert.equal(telugu.storage.get('khata-practice'), teluguSale);
  await teluguCommand('శర్మ గారు ౧౦౦ రూపాయలు ఇచ్చారు');
  assert.equal(telugu.get('review').hidden, true);
  assert.equal(telugu.get('receipt-balance').textContent, '₹200');
});

test('stops stalled recognition, ignores late callbacks, and allows a fresh spoken attempt', async () => {
  const attempts = [];
  class Recognition {
    start() { attempts.push(this); }
    abort() { this.aborted = true; this.onerror({ error: 'aborted' }); }
    result(transcript) { return this.onresult({ results: [[{ transcript }]] }); }
  }
  const app = page(new Map(), '?practice=1', Recognition);
  const mic = app.get('mic');
  const stop = app.get('mic-cancel');
  mic.onclick();
  assert.equal(stop.textContent, 'Stop listening');
  assert.equal(stop.hidden, false);
  assert.equal(app.timer().ms, 12000);
  stop.onclick();
  assert.equal(mic.disabled, false);
  assert.equal(stop.hidden, true);
  assert.equal(attempts[0].aborted, true);
  assert.equal(app.timer(), null);
  assert.equal(app.get('demo-fallback').open, true);
  assert.equal(app.get('manual').open, true);
  assert.match(app.get('msg').textContent, /Listening stopped/);
  mic.onclick();
  await attempts[0].result('Sharma ji ne 300 ka saman liya, udhaar likh do');
  attempts[0].onend();
  assert.equal(stop.hidden, false);
  assert.equal(app.get('review').hidden, true);
  await attempts[1].result('Sharma ji ne 300 ka saman liya, udhaar likh do');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.get('receipt-balance').textContent, '₹300');
  assert.equal(app.entries().length, 1);
  assert.equal(app.timer(), null);
  assert.equal(stop.hidden, true);
  mic.onclick();
  app.timer().callback();
  assert.equal(attempts[2].aborted, true);
  assert.equal(mic.disabled, false);
  assert.equal(app.get('receipt-balance').textContent, '₹300');
  assert.equal(app.entries().length, 1);
  for (const [error, message] of [
    ['not-allowed', /Allow microphone access/],
    ['audio-capture', /No microphone input/],
    ['service-not-allowed', /recognition is unavailable/],
    ['network', /Check your internet connection/],
    ['no-speech', /No speech was heard/]
  ]) {
    mic.onclick();
    const attempt = attempts.at(-1);
    attempt.onerror({ error });
    assert.match(app.get('msg').textContent, message);
    assert.equal(app.get('transcript').open, true);
    await attempt.result('Sharma ji ne 100 rupaye diye');
    assert.equal(app.get('review').hidden, true);
    assert.equal(app.entries().length, 1);
  }

  const handsFree = page(new Map(), '?practice=1', Recognition);
  const toggle = handsFree.get('hands-free');
  assert.equal(toggle.hidden, false);
  toggle.onclick();
  assert.equal(toggle.textContent, 'Stop hands-free');
  const commands = [
    'Sharma ji ne 300 ka saman liya, udhaar likh do',
    'Sharma ji ne 100 rupaye diye',
    'Sharma ji ka kitna baaki hai?'
  ];
  const replies = [
    'Sharma Ji: ₹300 credit saved. Balance ₹300.',
    'Sharma Ji: ₹100 payment saved. Balance ₹200.',
    'Sharma Ji owes ₹200.'
  ];
  for (const [index, transcript] of commands.entries()) {
    const active = attempts.at(-1);
    await active.result(transcript);
    assert.equal(handsFree.spoken(), replies[index]);
    assert.equal(attempts.at(-1), active, 'must wait for spoken readback');
    handsFree.finishReadback();
    assert.equal(handsFree.timer().ms, 250);
    handsFree.timer().callback();
    assert.notEqual(attempts.at(-1), active);
  }
  assert.equal(handsFree.entries().length, 2);
  assert.match(handsFree.get('msg').textContent, /owes ₹200/);
  const stopped = attempts.at(-1);
  await stopped.result('stop hands-free');
  handsFree.finishReadback();
  assert.equal(handsFree.timer(), null);
  assert.equal(attempts.at(-1), stopped);
  assert.equal(toggle.textContent, 'Start hands-free');
  toggle.onclick();
  const stalled = attempts.at(-1);
  await stalled.result('Sharma ji ne 100 rupaye diye');
  assert.match(handsFree.spoken(), /identical entry.*confirm again/);
  assert.equal(handsFree.timer().ms, 30_000);
  handsFree.timer().callback();
  assert.equal(toggle.textContent, 'Start hands-free');
  assert.equal(handsFree.get('demo-fallback').open, true);
  assert.match(handsFree.get('msg').textContent, /Could not play the reply/);
  handsFree.finishReadback();
  assert.equal(handsFree.timer(), null);
  assert.equal(attempts.at(-1), stalled);
  assert.equal(handsFree.entries().length, 2);

  toggle.onclick();
  const misheard = 'Sharma jai ka kitna baaki hai?';
  await attempts.at(-1).result(misheard);
  assert.match(handsFree.get('msg').textContent, /No saved account found for Sharma Jai/);
  assert.match(handsFree.spoken(), /1\. Sharma Ji.*use customer/);
  assert.equal(handsFree.get('balance-options').hidden, false);
  const editHeard = handsFree.get('edit-heard');
  const input = handsFree.get('transcript-input');
  let focused = false;
  input.focus = () => { focused = true; };
  assert.equal(editHeard.hidden, false);
  handsFree.finishReadback();
  handsFree.timer().callback();
  attempts.at(-1).onerror({ error: 'no-speech' });
  assert.match(handsFree.get('msg').textContent, /No speech was heard/);
  assert.equal(editHeard.hidden, false);
  assert.equal(handsFree.get('balance-options').hidden, false);
  editHeard.onclick();
  assert.equal(toggle.textContent, 'Start hands-free');
  assert.equal(handsFree.timer(), null);
  assert.equal(handsFree.get('transcript').open, true);
  assert.equal(input.value, misheard);
  assert.equal(focused, true);
  assert.equal(handsFree.entries().length, 2);
  input.value = 'Sharma ji ka kitna baki hai?';
  await handsFree.get('transcript-form').onsubmit({ preventDefault() {} });
  assert.match(handsFree.get('msg').textContent, /Sharma Ji owes ₹200/);
  assert.equal(editHeard.hidden, true);
  assert.equal(handsFree.entries().length, 2);
  assert.equal(handsFree.get('balance-options').hidden, true);

  await handsFree.submit('Arun', 'add', '10');
  await handsFree.submit('Priya', 'add', '20');
  await handsFree.submit('Ravi', 'add', '30');
  await handsFree.speak(misheard);
  const buttons = handsFree.get('balance-choice-buttons').children;
  assert.deepEqual(buttons.map(button => button.textContent), ['1. Sharma Ji', '2. Ravi', '3. Priya']);
  await handsFree.speak('use customer five');
  assert.equal(handsFree.get('balance-options').hidden, false);
  await buttons[0].onclick();
  assert.match(handsFree.get('msg').textContent, /Sharma Ji owes ₹200/);
  await handsFree.speak(misheard);
  await handsFree.speak('use customer one');
  assert.match(handsFree.get('msg').textContent, /Sharma Ji owes ₹200/);
  assert.equal(handsFree.get('balance-options').hidden, true);
  assert.equal(handsFree.entries().length, 5);

  const undo = page(new Map(), '?practice=1', Recognition);
  await undo.submit('Sharma Ji', 'add', '300');
  await undo.submit('Sharma Ji', 'pay', '100');
  const dictate = async text => {
    undo.get('mic').onclick();
    await attempts.at(-1).result(text);
  };
  await dictate('undo');
  assert.match(undo.get('undo-description').textContent, /Sharma Ji · Repayment · ₹100/);
  assert.equal(undo.get('undo-review').hidden, false);
  assert.equal(undo.entries().length, 2);
  await dictate('confirm');
  assert.equal(undo.get('undo-review').hidden, false);
  assert.equal(undo.entries().length, 2);
  undo.get('undo-keep').onclick();
  assert.equal(undo.get('undo-review').hidden, true);
  assert.equal(undo.entries().length, 2);
  await dictate('undo');
  const other = page(undo.storage, '?practice=1');
  await other.submit('Ravi', 'add', '50');
  undo.notifyStorage('khata-practice');
  await undo.get('undo-confirm').onclick();
  assert.match(undo.get('msg').textContent, /changed in another tab/);
  assert.equal(undo.entries().length, 3);
  await dictate('undo');
  await dictate('confirm undo');
  await dictate('undo');
  await dictate('confirm undo');
  assert.equal(undo.entries().length, 1);
  assert.equal(KhataCore.balanceOf(undo.entries(), 'sharma'), 300);

  let pack = 'downloadable';
  const installs = [];
  class LocalRecognition extends Recognition {
    get processLocally() { return this.local ?? false; }
    set processLocally(enabled) { this.local = enabled; }
    static async available(options) {
      assert.equal(options.processLocally, true);
      if (options.langs[0] === 'hi-IN') return 'available';
      return options.langs[0] === 'en-IN' ? pack : 'unavailable';
    }
    static async install(options) {
      installs.push(options.langs[0]);
      pack = 'available';
      return true;
    }
  }
  const local = page(new Map(), '?practice=1', LocalRecognition);
  const mode = local.get('local-speech-enabled');
  const remoteVoice = { lang: 'en-IN', localService: false };
  const otherLocalVoice = { lang: 'en-US', localService: true };
  const localVoice = { lang: 'en-IN', localService: true };
  local.setVoices([remoteVoice, otherLocalVoice, localVoice]);
  assert.equal(local.get('local-speech').hidden, false);
  local.get('mic').onclick();
  attempts.at(-1).onerror({ error: 'network' });
  assert.match(local.get('msg').textContent, /Enable on-device recognition/);
  assert.equal(local.get('speech-language-settings').open, true);
  assert.equal(local.get('local-speech').open, true);
  assert.equal(local.get('transcript').open, true);
  assert.equal(mode.checked, false);
  assert.equal(local.storage.has('voice-khata-local-speech'), false);
  assert.deepEqual(installs, []);
  mode.checked = true;
  await mode.onchange();
  assert.equal(local.get('local-speech-install').hidden, false);
  const beforeLocal = attempts.length;
  local.get('mic').onclick();
  assert.equal(attempts.length, beforeLocal);
  assert.equal(local.get('transcript').open, true);
  await local.get('local-speech-install').onclick();
  assert.deepEqual(installs, ['en-IN']);
  local.get('mic').onclick();
  const engine = attempts.at(-1);
  assert.equal(engine.processLocally, true);
  assert.equal(engine.interimResults, true);
  await engine.onresult({results: [Object.assign([{ transcript: 'Add' }], { isFinal: false })]});
  assert.equal(local.get('review').hidden, true);
  await engine.onresult({results: [Object.assign([{ transcript: 'Sharma took 300 credit' }], { isFinal: true })]});
  assert.equal(local.get('review').hidden, true);
  assert.equal(local.get('receipt-balance').textContent, '₹300');
  assert.equal(local.spokenVoice(), localVoice);
  assert.equal(local.entries().length, 1);
  local.setVoices([remoteVoice]);
  local.get('hands-free').onclick();
  assert.equal(attempts.length, beforeLocal + 1);
  assert.equal(local.get('local-reply-warning').hidden, false);
  const beforeSaveSpeech = local.speechCount();
  await local.submit('Sharma', 'pay', '100');
  assert.equal(local.get('receipt-balance').textContent, '₹200');
  assert.equal(local.speechCount(), beforeSaveSpeech);
  local.get('hands-free').onclick();
  assert.equal(local.get('local-reply-warning').hidden, false);
  local.setVoices([remoteVoice, localVoice]);
  local.fireVoicesChanged();
  assert.equal(local.get('local-reply-warning').hidden, true);
  assert.equal(attempts.length, beforeLocal + 1);
  local.get('lang').value = 'te';
  await local.get('lang').onchange();
  local.get('mic').onclick();
  assert.equal(attempts.length, beforeLocal + 1);
  const unavailable = page(local.storage, '?practice=1', Recognition);
  unavailable.get('mic').onclick();
  assert.equal(attempts.length, beforeLocal + 1);
  assert.equal(unavailable.get('local-speech-enabled').checked, true);
  unavailable.get('local-speech-enabled').checked = false;
  await unavailable.get('local-speech-enabled').onchange();
  unavailable.get('mic').onclick();
  assert.equal(attempts.length, beforeLocal + 2);

  const shared = new Map();
  const owner = page(shared, '?practice=1', LocalRecognition);
  const openPeer = page(shared, '?practice=1', LocalRecognition);
  const delayedPeer = page(shared, '?practice=1', LocalRecognition);
  openPeer.get('mic').onclick();
  const standard = attempts.at(-1);
  assert.equal(standard.processLocally, false);
  owner.get('local-speech-enabled').checked = true;
  await owner.get('local-speech-enabled').onchange();
  openPeer.setVoices([remoteVoice, localVoice]);
  await openPeer.speak('aaj ka total');
  assert.equal(openPeer.spokenVoice(), localVoice);
  await openPeer.notifyStorage('voice-khata-local-speech', 'on');
  assert.equal(standard.aborted, true);
  assert.equal(openPeer.get('local-speech-enabled').checked, true);
  const beforeQueuedEvent = attempts.length;
  delayedPeer.get('mic').onclick();
  assert.equal(attempts.length, beforeQueuedEvent);
  assert.equal(delayedPeer.get('local-speech-enabled').checked, true);
  owner.get('local-speech-enabled').checked = false;
  await owner.get('local-speech-enabled').onchange();
  await openPeer.notifyStorage('voice-khata-local-speech', 'off');
  openPeer.get('mic').onclick();
  assert.equal(attempts.at(-1).processLocally, true);

  const split = page(new Map(), '?practice=1', LocalRecognition);
  split.setVoices([localVoice]);
  split.get('speech-language').value = 'hi';
  await split.get('speech-language').onchange();
  assert.equal(split.get('speech-language-label').textContent, 'Microphone language · हिन्दी');
  split.get('local-speech-enabled').checked = true;
  await split.get('local-speech-enabled').onchange();
  split.get('mic').onclick();
  let splitEngine = attempts.at(-1);
  assert.equal(splitEngine.lang, 'hi-IN');
  await splitEngine.onresult({results: [Object.assign([{ transcript: 'शर्मा जी ने 300 का समन लिया उधर लिख दो' }], { isFinal: true })]});
  assert.equal(split.get('review').hidden, true);
  assert.equal(split.get('receipt-balance').textContent, '₹300');
  assert.equal(split.spokenVoice(), localVoice);
  assert.equal(split.entries().length, 1);
  await split.speak('शर्मा जी ने 300 का समन लिया उधर लिख दो');
  assert.match(split.get('review-repeat').textContent, /फिर पुष्टि करें/);
  await split.speak('पुष्टि करें');
  assert.equal(split.entries().length, 1);
  assert.match(split.spoken(), /phir pushti karein/);
  await split.speak('phir pushti karein');
  assert.equal(split.entries().length, 2);
  await split.speak('undo');
  assert.match(split.get('msg').textContent, /हटाना पक्का करें/);
  assert.match(split.spoken(), /hatana pakka karein/);
  await split.speak('hatana pakka karein');
  assert.equal(split.entries().length, 1);
  split.get('mic').onclick();
  splitEngine = attempts.at(-1);
  split.get('speech-language').value = 'te';
  await split.get('speech-language').onchange();
  assert.equal(splitEngine.aborted, true);
  const again = page(split.storage, '?practice=1', LocalRecognition);
  assert.equal(again.get('speech-language').value, 'te');
  assert.equal(again.get('lang').value, 'en');
  assert.equal(again.get('local-speech-enabled').checked, true);
  again.get('speech-language').value = '';
  await again.get('speech-language').onchange();
  again.get('mic').onclick();
  assert.equal(attempts.at(-1).lang, 'en-IN');
});

test('rehearsal persists through midnight, rejects negated writes, and deliberately undoes', async () => {
  const app = page();
  app.setClock(new Date(2026, 10, 27, 23, 59, 58));
  app.focus();
  assert.equal(app.dayTimer().ms, 2000);
  await app.handle('Sharma ji ne 300 ka saman liya, udhaar likh do');
  await app.handle('Sharma ji ne 100 rupaye diye');
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  assert.match(app.get('today').textContent, /credit given ₹300, received ₹100/);
  const beforeMidnight = app.storage.get('khata');
  app.setClock(new Date(2026, 10, 28));
  app.dayTimer().callback();
  assert.match(app.get('today').textContent, /credit given ₹0, received ₹0/);
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  assert.equal(app.storage.get('khata'), beforeMidnight);
  await app.handle('Sharma ji ka kitna baaki hai?');
  assert.match(app.get('msg').textContent, /owes ₹200/);
  const refreshed = page(app.storage);
  refreshed.setClock(new Date(2026, 10, 27, 23, 59));
  refreshed.focus();
  assert.match(refreshed.get('today').textContent, /credit given ₹300, received ₹100/);
  await refreshed.handle('aaj ka total');
  assert.match(refreshed.get('msg').textContent, /credit given ₹300, received ₹100/);
  refreshed.setClock(new Date(2026, 10, 28, 8));
  refreshed.focus();
  assert.match(refreshed.get('today').textContent, /credit given ₹0, received ₹0/);
  assert.match(refreshed.get('msg').textContent, /credit given ₹0, received ₹0/);
  assert.equal(refreshed.dayTimer().ms, +new Date(2026, 10, 29) - +new Date(2026, 10, 28, 8));
  await refreshed.speak('Sharma ji ka kitna baki hai');
  assert.match(refreshed.get('msg').textContent, /Sharma Ji owes ₹200/);
  assert.equal(refreshed.get('review').hidden, true);
  await refreshed.handle('do not undo');
  await refreshed.handle('Sharma ji did not pay 100 rupees');
  await refreshed.handle('Sharma ji paid 100?');
  assert.equal(refreshed.entries().length, 2);
  await refreshed.handle('undo');
  assert.equal(KhataCore.balanceOf(refreshed.entries(), 'sharma'), 300);
  await refreshed.handle('Sharma ji ne rupaye diye');
  assert.match(refreshed.get('msg').textContent, /How much/);
  await refreshed.handle('not 50');
  assert.equal(refreshed.entries().length, 1);
});

test('Hindi-script sale, repayment, and balance stay on one account after reload', async () => {
  const app = page();
  await app.speak('शर्मा जी ने 300 का समन लिया उधर लिख दो');
  await app.get('review-save').onclick();
  await app.speak('शर्मा जी ने ₹100 दिये');
  assert.equal(app.get('review-account').hidden, true);
  await app.get('review-save').onclick();
  const restored = page(app.storage);
  await restored.speak('शर्मा जी का कितना बकाया है?');
  assert.match(restored.get('msg').textContent, /शर्मा जी owes ₹200/);
  assert.equal(restored.get('list').children.length, 1);
  await restored.speak('undo');
  assert.equal(KhataCore.balanceOf(restored.entries(), 'शर्मा'), 200);
  await restored.speak('confirm undo');
  assert.equal(KhataCore.balanceOf(restored.entries(), 'शर्मा'), 300);
});

test('natural returned-cash and query phrases reconcile one account and today’s totals', async () => {
  const app = page();
  await app.speak('शर्मा जी ने 300 का समन लिया उधर लिख दो');
  await app.get('review-save').onclick();
  await app.speak('शर्मा जी ने ₹100 वापस किए');
  assert.equal(app.get('review-account').hidden, true);
  assert.equal(app.get('review-entry').textContent, 'शर्मा जी · Repayment · ₹100');
  assert.equal(app.entries().length, 1);
  await app.get('review-save').onclick();
  const restored = page(app.storage);
  const saved = restored.storage.get('khata');
  await restored.speak('शर्मा जी के खाते में कितना बकाया है');
  assert.equal(restored.get('msg').textContent, 'शर्मा जी owes ₹200.');
  await restored.speak('आज का टोटल कितना है');
  assert.match(restored.get('msg').textContent, /credit given ₹300, received ₹100/);
  assert.equal(restored.get('cancel-question').hidden, true);
  await restored.speak('शर्मा जी को ₹100 वापस किए');
  assert.equal(restored.get('review').hidden, true);
  await restored.speak('क्या शर्मा जी ने ₹100 दिए');
  assert.equal(restored.get('review').hidden, true);
  assert.equal(restored.storage.get('khata'), saved);
  assert.equal(restored.get('list').children.length, 1);
});

test('offers an older close spelling before unrelated recent accounts and requires a separate save', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  for (const name of ['Anita', 'Ravi', 'Priya', 'Meera']) await app.submit(name, 'add', '10');
  const saved = app.storage.get('khata');
  await app.speak('Sarma ji ka kitna baaki hai?');
  assert.match(app.get('msg').textContent, /No saved account found for Sarma Ji/);
  assert.equal(app.get('balance-choice-buttons').children[0].textContent, '1. Sharma Ji');
  await app.speak('use customer one');
  assert.equal(app.get('msg').textContent, 'Sharma Ji owes ₹300.');
  assert.equal(app.storage.get('khata'), saved);

  await app.speak('Sarma ji ne ₹100 diye');
  const olderChoice = app.get('review-customers').children[0];
  assert.equal(olderChoice.textContent, '1. Sharma Ji');
  assert.equal(app.storage.get('khata'), saved);
  await olderChoice.onclick();
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹100');
  assert.equal(app.get('review-balance').textContent, 'Balance after save ₹200');
  assert.equal(app.storage.get('khata'), saved);
  await app.get('review-save').onclick();
  assert.equal(KhataCore.balanceOf(app.entries(), 'sharma'), 200);
  assert.equal(app.entries().some(entry => entry.key === 'sarma'), false);
});

test('flags a repayment in a different script until its existing customer is selected', async () => {
  const app = page();
  await app.speak('use customer 1');
  assert.match(app.get('msg').textContent, /Start a transaction/);
  assert.deepEqual(app.entries(), []);
  await app.speak('Sharma ji ne 300 ka saamaan liya, udhaar likh do');
  await app.get('review-save').onclick();
  await app.speak('शर्मा जी ने 100 रूपये दिये');
  assert.equal(app.get('review-account').hidden, false);
  assert.equal(app.get('review-customers').children[0].textContent, '1. Sharma Ji');
  assert.match(app.spoken(), /no saved account/);
  assert.match(app.spoken(), /use customer/);
  await app.speak('use customer three');
  assert.match(app.get('msg').textContent, /not on the list/);
  assert.equal(app.get('review').hidden, false);
  await app.speak('खाता चुनें १');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹100');
  assert.equal(app.get('review-customers').hidden, true);
  assert.equal(app.get('review-balance').textContent, 'Balance after save ₹200');
  assert.equal(app.entries().length, 1);
  app.get('review-cancel').onclick();
  await app.speak('शर्मा जी ने 100 रूपये दिये');
  app.get('review-edit').onclick();
  app.get('review-name').value = 'Sharma Ji';
  app.get('review-form').onsubmit({ preventDefault() {} });
  assert.equal(app.get('review-account').hidden, true);
  assert.equal(app.entries().length, 1);
  await app.get('review-save').onclick();
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  assert.equal(app.get('list').children.length, 1);
});

test('previews a balance or advance in exact paise without writing the draft', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300.10');
  await app.speak('Sharma ji ne 1000 rupaye diye');
  assert.equal(app.get('review-balance').textContent, 'Advance after save ₹699.9');
  assert.match(app.spoken(), /Advance after save ₹699\.9/);
  assert.equal(app.entries().length, 1);
  app.get('review-edit').onclick();
  assert.equal(app.get('review-balance').hidden, true);
  app.get('review-input-amount').value = '100.05';
  app.get('review-form').onsubmit({ preventDefault() {} });
  assert.equal(app.get('review-balance').textContent, 'Balance after save ₹200.05');
  assert.equal(app.entries().length, 1);
  await app.get('review-save').onclick();
  assert.equal(app.get('receipt-balance').textContent, '₹200.05');
  assert.equal(app.get('review-balance').hidden, true);
});

test('manual fallback records arbitrary entries and displays history', async () => {
  const app = page();
  assert.equal(app.get('manual').open, true);
  await app.submit('अनिता', 'add', '₹१,२५०.५०');
  await app.submit('अनिता', 'pay', '౨౦౦');
  assert.equal(app.get('receipt-balance').textContent, '₹1,050.5');
  assert.equal(app.get('history-list').children.length, 2);
  await app.submit('अनिता', 'pay', '-100');
  assert.equal(app.entries().length, 2);
});

test('identical recent transactions need an explicit second-entry confirmation', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  await app.speak('Sharma ji ne 100 rupaye diye');
  await app.speak('confirm');
  await app.speak('Sharma ji ne 100 rupaye diye');
  assert.equal(app.get('review-save').textContent, 'Save another entry');
  assert.match(app.get('review-repeat').textContent, /identical entry/);
  assert.match(app.spoken(), /confirm again/);
  await app.speak('confirm');
  assert.equal(app.entries().length, 2);
  assert.equal(app.get('review').hidden, false);
  await app.speak('confirm again');
  assert.equal(app.entries().length, 3);
  assert.equal(app.get('receipt-balance').textContent, '₹100');
});

test('racing ledger writes require a fresh review of duplicates or changed balances', async () => {
  const first = page();
  const second = page(first.storage);
  const phrase = 'Sharma ji ne 300 ka saman liya, udhaar likh do';
  await first.speak(phrase);
  await second.speak(phrase);
  assert.equal(second.get('review-repeat').hidden, true);
  await first.get('review-save').onclick();
  await second.get('review-save').onclick();
  assert.equal(second.entries().length, 1);
  assert.equal(second.get('review-save').textContent, 'Save another entry');
  await second.get('review-save').onclick();
  assert.equal(second.entries().length, 2);
  assert.equal(second.get('receipt-balance').textContent, '₹600');

  await second.speak('Sharma ji ne 100 rupaye diye');
  assert.equal(second.get('review-balance').textContent, 'Balance after save ₹500');
  await first.submit('Sharma Ji', 'pay', '550');
  second.notifyStorage();
  assert.equal(second.get('review-balance').hidden,true);
  assert.equal(second.get('review-stale').hidden,false);
  assert.match(second.get('review-stale').textContent,/changed in another tab/);
  await second.speak('confirm');
  assert.equal(second.entries().length, 3);
  assert.equal(second.get('review-balance').textContent, 'Advance after save ₹50');
  assert.match(second.get('msg').textContent, /account changed in another tab/);
  assert.match(second.spoken(), /Advance after save ₹50/);
  await first.submit('Ravi', 'add', '10');
  second.notifyStorage();
  await second.speak('confirm');
  assert.equal(second.entries().length, 5);
  assert.equal(KhataCore.balanceOf(second.entries(), 'sharma'), -50);
});

test('history offers a microphone-free undo and leaves records intact if cancelled', async () => {
  const app = page();
  assert.equal(app.get('undo-last').hidden, true);
  await app.submit('Sharma Ji', 'add', '300');
  await app.submit('Sharma Ji', 'pay', '100');
  const reopened = page(app.storage);
  assert.equal(reopened.get('undo-last').textContent, 'Undo last entry');
  assert.equal(reopened.get('undo-last').hidden, false);
  await reopened.get('undo-last').onclick();
  assert.equal(reopened.entries().length, 2);
  reopened.allowClear();
  await reopened.get('undo-last').onclick();
  assert.equal(reopened.entries().length, 1);
  await reopened.handle('Sharma ji ka kitna baaki hai?');
  assert.match(reopened.get('msg').textContent, /owes ₹300/);
});

test('saved advances read consistently in the receipt, ledger, and spoken balance query', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '200');
  await app.speak('Sharma ji ne 1000 rupaye diye');
  assert.equal(app.get('review-balance').textContent, 'Advance after save ₹800');
  await app.get('review-save').onclick();
  assert.equal(app.get('receipt-balance-label').textContent, 'Advance after entry');
  assert.equal(app.get('receipt-balance').textContent, '₹800');
  assert.match(app.spoken(), /Advance after entry ₹800/);
  assert.equal(app.get('list').children[0].children[1].textContent, 'Advance ₹800');
  const restored = page(app.storage);
  await restored.speak('Sharma ji ka kitna baaki hai?');
  assert.equal(restored.spoken(), 'Sharma Ji has an advance of ₹800.');
  await restored.submit('Sharma Ji', 'add', '850');
  assert.equal(restored.get('receipt-balance-label').textContent, 'Balance after entry');
  assert.equal(restored.get('receipt-balance').textContent, '₹50');
});

test('spoken writes show a review, save once after confirmation, and allow discard', async () => {
  const app = page();
  await app.speak('Sharma ji ne 300 ka saman liya, udhaar likh do');
  assert.deepEqual(app.entries(), []);
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Credit sale · ₹300');
  assert.match(app.spoken(), /Sharma Ji\. Credit sale\. ₹300.*say “confirm”/);
  assert.equal(app.get('receipt').hidden, true);
  await app.speak('confirm');
  await app.speak('confirm');
  assert.equal(app.entries().length, 1);
  assert.equal(app.get('receipt-balance').textContent, '₹300');

  await app.speak('Ravi is going to pay 100 tomorrow');
  assert.equal(app.entries().length, 1);
  await app.speak('undo');
  assert.equal(app.entries().length, 1);
  assert.equal(app.get('review').hidden, true);

  await app.speak('Sharma ji ne rupaye diye');
  await app.speak('100 rupees');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹100');
  assert.equal(app.entries().length, 1);
  await app.get('review-save').onclick();
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  app.get('transcript-input').value = 'undo';
  await app.get('transcript-form').onsubmit({ preventDefault() {} });
  assert.equal(KhataCore.balanceOf(app.entries(), 'sharma'), 200);
  await app.get('undo-confirm').onclick();
  assert.equal(KhataCore.balanceOf(app.entries(), 'sharma'), 300);
});

test('backup round trip, invalid restore, nonempty restore, and clear cancellation', async () => {
  const limits = page();
  await limits.submit('Limit', 'add', '30000000000000');
  assert.equal(limits.entries().length, 1);
  const originalLimit = limits.storage.get('khata');
  await limits.submit('Another', 'add', '30000000000000');
  assert.match(limits.get('msg').textContent, /precision limit/);
  assert.equal(limits.storage.get('khata'), originalLimit);
  const invalidAmountBackup = JSON.stringify({ version: 1, entries: [
    { name: 'Ravi', key: 'ravi', type: 'add', amount: 12.345, ts: Date.now() }
  ] });
  const limitsRestore = page();
  limitsRestore.allowClear();
  await limitsRestore.restore(invalidAmountBackup);
  assert.match(limitsRestore.get('msg').textContent, /valid Voice Khata backup/);
  assert.equal(limitsRestore.storage.has('khata'), false);

  const app = page();
  await app.submit('Priya', 'add', '300');
  await app.submit('Priya', 'pay', '100');
  const original = app.entries();
  const backup = await app.backup();
  const fresh = page();
  await fresh.restore(backup);
  assert.match(fresh.confirmation(), /2 transactions and 0 linked names/);
  assert.equal(fresh.storage.has('khata'), false);
  fresh.allowClear();
  await fresh.restore(backup);
  assert.deepEqual(fresh.entries(), original);
  await app.get('clear').onclick();
  assert.deepEqual(app.entries(), original);
  await app.restore(backup);
  assert.match(app.get('msg').textContent, /empty ledger/);
  app.allowClear();
  await app.get('clear').onclick();
  await app.restore('{"version":1,"entries":[{"name":"invalid"}]}');
  assert.deepEqual(app.entries(), []);
  await app.restore(JSON.stringify({ version: 1, entries: [original[0], { ...original[1], key: 'another-customer' }] }));
  assert.match(app.get('msg').textContent, /valid Voice Khata backup/);
  assert.deepEqual(app.entries(), []);
  await app.restore(backup);
  assert.deepEqual(app.entries(), original);
  assert.equal(KhataCore.balanceOf(app.entries(), 'priya'), 200);

  const report = page();
  await report.submit('శర్మ, "గారు"', 'add', '125.05');
  await report.submit('अनिता', 'pay', '100.50');
  await report.submit('=1+1', 'add', '10');
  const csv = await report.csv();
  assert.match(csv, /^Timestamp \(UTC\),Customer,Transaction type,Amount \(INR\)\r\n/);
  assert.ok(csv.includes(',"శర్మ, ""గారు""",Credit sale,125.05\r\n'));
  assert.ok(csv.includes(',"अनिता",Repayment,100.50\r\n'));
  assert.ok(csv.includes(',"Customer: =1+1",Credit sale,10.00\r\n'));
});

test('links existing spellings across scripts and preserves them through reload and backup', async () => {
  const legacy = [
    { name: 'Sharma Ji', key: 'sharma', type: 'add', amount: 300, ts: 1234567890000 },
    { name: 'शर्मा जी', key: 'शर्मा', type: 'pay', amount: 100, ts: 1234567900000 }
  ];
  const app = page(new Map([['khata', JSON.stringify(legacy)]]));
  await app.link('शर्मा जी', 'Sharma Ji');
  assert.equal(app.get('alias-list').children.length, 0);
  app.allowClear();
  await app.link('शर्मा जी', 'Sharma Ji');
  assert.equal(app.get('list').children.length, 1);
  assert.deepEqual(app.entries(), legacy);
  await app.speak('शर्मा जी ने 50 रुपये दिए');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹50');
  await app.speak('confirm');

  const restored = page();
  restored.allowClear();
  await restored.restore(await page(app.storage).backup());
  await restored.handle('शर्मा जी का कितना बाकी है?');
  assert.match(restored.get('msg').textContent, /Sharma Ji owes ₹150/);
  assert.equal(restored.get('alias-list').children.length, 1);
  await restored.handle('Anil balance?');
  assert.match(restored.get('msg').textContent, /No saved account found/);
  await restored.submit('Anita', 'add', '25');
  restored.get('list').children[0].children[0].children[0].onclick();
  assert.equal(restored.get('history').open, true);
  assert.equal(restored.get('history-customer').textContent, 'Transactions for · Sharma Ji');
  assert.equal(restored.get('history-balance').textContent, 'Current balance ₹150');
  assert.equal(restored.get('history-list').children.length, 3);
  assert.ok(restored.get('history-list').children.some(item => /शर्मा जी/.test(item.children[0].textContent)));
  assert.ok(restored.get('history-list').children.every(item => !/Anita/.test(item.children[0].textContent)));
  assert.equal(restored.get('history-csv').hidden, false);
  const statement = await restored.customerCsv();
  assert.equal(statement.trim().split('\r\n').length, 4);
  assert.ok(statement.includes(',"Sharma Ji",Repayment,100.00'));
  assert.ok(!statement.includes('Anita'));
  await restored.handle('undo');
  assert.equal(restored.entries().length, 4);
  assert.match(restored.get('msg').textContent, /Open all transactions/);
  restored.correct(2);
  await restored.submit('Sharma Ji', 'add', '250');
  assert.equal(restored.entries()[0].amount, 250);
  assert.equal(restored.entries()[3].name, 'Anita');
  assert.equal(restored.get('history-balance').textContent, 'Current balance ₹100');
  restored.get('history-all').onclick();
  assert.equal(restored.get('history-list').children.length, 4);
  assert.equal(restored.get('undo-last').hidden, false);

  const longHistory = page(new Map([['khata', JSON.stringify(Array.from({ length: 31 }, (_, index) => ({
    name: 'Sharma Ji', key: 'sharma', type: 'add', amount: index + 1, ts: 1700000000000 + index
  })))]]));
  assert.equal(longHistory.get('history-list').children.length, 25);
  assert.equal(longHistory.get('history-more').hidden, false);
  longHistory.get('history-more').onclick();
  assert.equal(longHistory.get('history-list').children.length, 31);
  assert.equal(longHistory.get('history-more').hidden, true);
  longHistory.correct(30);
  assert.equal(longHistory.get('manual-amount').value, '1');
});

test('rejects cyclic aliases in a backup without importing any entries', async () => {
  const app = page();
  const entries = [{ name: 'Ravi', key: 'ravi', type: 'add', amount: 100, ts: 1234567890000 }];
  const aliases = [{ alias: 'Ravi', key: 'arun', name: 'Arun' }, { alias: 'Arun', key: 'ravi', name: 'Ravi' }];
  await app.restore(JSON.stringify({ version: 2, entries, aliases }));
  assert.match(app.get('msg').textContent, /valid Voice Khata backup/);
  assert.deepEqual(app.entries(), []);
});

test('corrects an older entry in place and refuses a stale correction from another tab', async () => {
  const first = page();
  await first.submit('Ravi', 'add', '300');
  await first.submit('Ravi', 'pay', '100');
  const second = page(first.storage);
  first.correct(1);
  second.correct(1);
  const original = first.entries()[0];
  await second.submit('Ravi', 'add', '250');
  await first.submit('Ravi', 'add', '999');
  assert.match(first.get('msg').textContent, /changed in another tab/);
  assert.equal(first.entries()[0].ts, original.ts);
  assert.equal(first.entries()[0].amount, 250);
  assert.ok(first.entries()[0].editedAt);
  assert.deepEqual(first.entries()[0].previous, { name: 'Ravi', amount: 300, type: 'add' });
  assert.equal(KhataCore.balanceOf(first.entries(), 'ravi'), 150);
  assert.match(first.get('history-list').children[1].children[0].textContent, /Corrected/);
  await first.handle('undo');
  assert.equal(KhataCore.balanceOf(first.entries(), 'ravi'), 250);
});

test('refuses to save a spoken draft if its linked account changes before confirmation', async () => {
  const first = page();
  await first.submit('Sharma Ji', 'add', '300');
  const second = page(first.storage);
  await first.speak('शर्मा जी ने 100 रुपये दिए');
  assert.match(first.get('review-entry').textContent, /शर्मा जी/);
  second.allowClear();
  await second.link('शर्मा जी', 'Sharma Ji');
  await first.get('review-save').onclick();
  assert.equal(first.entries().length, 1);
  assert.match(first.get('msg').textContent, /linked account changed/);
});

test('unreadable ledger data is preserved until clear is deliberately confirmed', async () => {
  const storage = new Map([['khata', '{"version":3,"entries":[{}]}']]);
  const app = page(storage);
  assert.equal(app.get('storage').hidden, false);
  await app.submit('Ravi', 'add', '100');
  assert.equal(storage.get('khata'), '{"version":3,"entries":[{}]}');
  await app.handle('Ravi balance?');
  assert.match(app.get('msg').textContent, /storage is unavailable/);
  app.allowClear();
  await app.get('clear').onclick();
  assert.deepEqual(app.entries(), []);
});

test('rejects a correction after another tab relinks its account, and permits unlinking without loss', async () => {
  const first = page();
  await first.submit('Sharma Ji', 'add', '300');
  await first.submit('शर्मा जी', 'pay', '100');
  first.correct(0);
  const second = page(first.storage);
  second.allowClear();
  await second.link('शर्मा जी', 'Sharma Ji');
  await first.submit('शर्मा जी', 'pay', '150');
  assert.match(first.get('msg').textContent, /changed in another tab/);
  const saved = first.entries();
  assert.equal(saved[1].amount, 100);
  await second.get('alias-list').children[0].children[0].onclick();
  assert.deepEqual(second.entries(), saved);
  await second.handle('Sharma Ji balance?');
  assert.match(second.get('msg').textContent, /owes ₹300/);
  assert.equal(second.get('alias-list').children.length, 0);
});

test('preserves the existing alias graph if its main account is proposed as another alias', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  await app.submit('Ravi', 'add', '150');
  app.allowClear();
  await app.link('शर्मा जी', 'Sharma Ji');
  await app.link('Sharma Ji', 'Ravi');
  assert.match(app.get('msg').textContent, /different spelling with no existing links/);
  assert.equal(app.get('alias-list').children.length, 1);
  assert.equal(app.get('list').children.length, 2);
});

test('requires review of edited name, type, and amount before a dictated command can commit', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  app.get('transcript-input').value = 'Sarma ji ne 1000 rupaye diye';
  await app.get('transcript-form').onsubmit({ preventDefault() {} });
  assert.match(app.get('review-entry').textContent, /Sarma Ji · Repayment · ₹1,000/);
  app.get('review-edit').onclick();
  app.get('review-name').value = 'Sharma Ji';
  app.get('review-kind').value = 'pay';
  app.get('review-input-amount').value = '१००';
  await app.speak('confirm');
  assert.equal(app.get('review-save').disabled, true);
  assert.equal(app.entries().length, 1);
  app.get('review-form').onsubmit({ preventDefault() {} });
  assert.match(app.spoken(), /Sharma Ji\. Repayment\. ₹100/);
  assert.equal(app.entries().length, 1);
  await app.get('review-save').onclick();
  assert.equal(app.get('receipt-balance').textContent, '₹200');
});

test('interrupted and ambiguous speech require clarification before preparing an entry', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  await app.speak('Sharma ji ne 100 rupaye diye, doodh 40 ka hai');
  assert.match(app.get('msg').textContent, /More than one amount/);
  assert.equal(app.get('review').hidden, true);
  await app.speak('100 rupees');
  assert.match(app.get('msg').textContent, /credit sale or repayment/);
  assert.equal(app.entries().length, 1);
  await app.speak('doodh 40 ka hai');
  assert.match(app.get('msg').textContent, /along with the customer and amount/);
  assert.equal(app.get('review').hidden, true);
  await app.speak('Sharma ji paid');
  assert.match(app.get('msg').textContent, /How much/);
  await app.speak('Ravi 50');
  assert.equal(app.get('review').hidden, true);
  assert.match(app.get('msg').textContent, /another transaction/);
  await app.speak('paid 100');
  assert.match(app.get('msg').textContent, /Whose account/);
  await app.speak('Ravi Baki');
  assert.equal(app.get('review-entry').textContent, 'Ravi Baki · Repayment · ₹100');
  assert.equal(app.entries().length, 1);
  app.get('review-cancel').onclick();
  await app.speak('paid 100');
  await app.speak('Sharma ji 150');
  assert.equal(app.get('review').hidden, true);
  assert.match(app.get('msg').textContent, /another transaction/);
  await app.speak('Sharma ji paid');
  await app.speak('undo');
  assert.equal(app.entries().length, 1);
  assert.match(app.get('msg').textContent, /Question cancelled/);
  await app.speak('paid 100');
  assert.equal(app.get('cancel-question').hidden, false);
  app.get('cancel-question').onclick();
  assert.equal(app.get('cancel-question').hidden, true);
  await app.speak('Ravi');
  assert.equal(app.get('review').hidden, true);
  await app.speak('Sharma ji 100');
  assert.match(app.get('msg').textContent, /Sharma Ji · ₹100. Credit sale or repayment/);
  assert.equal(app.get('review').hidden, true);
  await app.speak('भुगतान');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹100');
  assert.equal(app.entries().length, 1);
  await app.speak('confirm');
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  await app.speak('Sharma जी ने 75 का भुगतान किया');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹75');
  await app.speak('confirm');
  assert.equal(app.get('receipt-name').textContent, 'Sharma Ji');
  assert.equal(app.get('receipt-balance').textContent, '₹125');
});

test('accepts an explicit spoken amount correction and reviews it again before saving', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  await app.speak('Sharma ji ne 1000 rupaye diye');
  await app.speak('change amount to 100 and 50');
  assert.match(app.get('review-entry').textContent, /₹1,000/);
  await app.speak('మొత్తం మార్చి ౧౦౦');
  assert.equal(app.entries().length, 1);
  await app.speak('confirm');
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  const saved = app.storage.get('khata');
  await app.speak('Sharma ji ne 1000 rupaye diye');
  await app.speak('राशि बदलकर नहीं सो कर दो');
  assert.match(app.get('review-entry').textContent, /₹1,000/);
  await app.speak('राशि बदलकर सो कर दो');
  assert.match(app.get('review-entry').textContent, /Repayment · ₹100$/);
  assert.equal(app.get('storage').hidden, true);
  await app.speak('इज छोड़ दो');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.get('msg').textContent, 'Entry discarded.');
  await app.speak('इसे छोड़ दो');
  assert.equal(app.storage.get('khata'), saved);
});

test('keeps an open repayment and unapplied edits through interruptions and read-only queries', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  const saved = app.storage.get('khata');
  await app.speak('Sharma ji ne 1000 rupaye diye');
  for (const interruption of ['hello there', 'doodh 40 ka hai', 'no wait',
    'Sharma ji ne 100 rupaye diye doodh 40 ka hai', 'Ravi paid']) {
    await app.speak(interruption);
    assert.match(app.get('msg').textContent, /draft is still open/);
    assert.equal(app.get('review').hidden, false);
    assert.match(app.get('review-entry').textContent, /Repayment · ₹1,000/);
    assert.equal(app.storage.get('khata'), saved);
  }
  await app.speak('Sharma ji ka kitna baaki hai?');
  assert.equal(app.get('msg').textContent, 'Sharma Ji owes ₹300.');
  app.get('review-edit').onclick();
  app.get('review-input-amount').value = '100';
  await app.speak('aaj ka total');
  assert.equal(app.get('msg').textContent, app.get('today').textContent);
  assert.equal(app.get('review-form').hidden, false);
  assert.equal(app.get('review-save').disabled, true);
  assert.equal(app.get('review-input-amount').value, '100');
  assert.equal(app.storage.get('khata'), saved);
  app.get('review-form').onsubmit({ preventDefault() {} });
  await app.speak('confirm');
  assert.equal(app.get('receipt-balance').textContent, '₹200');
  assert.equal(app.entries().length, 2);
});

test('resumes a missing amount after another question or unrelated speech', async () => {
  const app = page();
  await app.submit('Sharma Ji', 'add', '300');
  await app.speak('Sharma ji paid');
  await app.speak('balance?');
  assert.match(app.get('msg').textContent, /customer’s name with the balance question/);
  assert.equal(app.get('cancel-question').hidden, false);
  await app.speak('Sharma ji balance?');
  assert.equal(app.get('msg').textContent, 'Sharma Ji owes ₹300.');
  assert.equal(app.get('cancel-question').hidden, false);
  await app.speak('hello there');
  assert.match(app.get('msg').textContent, /How much.*Sharma Ji/);
  await app.speak('100 rupees');
  assert.equal(app.get('review-entry').textContent, 'Sharma Ji · Repayment · ₹100');
  assert.equal(app.get('cancel-question').hidden, true);
  assert.equal(app.entries().length, 1);
});

test('practice samples and reset operate separately from the shop ledger', async () => {
  const shop = page();
  await shop.submit('Anita', 'add', '120');
  assert.equal(shop.get('demo').hidden, true);
  await shop.get('demo').children[0].onclick();
  const practice = page(shop.storage, '?practice=1');
  assert.equal(practice.get('practice-banner').hidden, false);
  assert.deepEqual(practice.entries(), []);
  await practice.get('demo').children[0].onclick();
  await practice.get('demo').children[6].onclick();
  assert.match(practice.get('review-entry').textContent, /₹1,000/);
  assert.equal(practice.entries().length, 1);
  assert.equal(shop.entries().length, 1);
  practice.get('lang').value = 'hi';
  practice.get('lang').onchange();
  const reopened = page(shop.storage, '?practice=1');
  assert.equal(reopened.get('lang').value, 'hi');
  assert.equal(reopened.get('list')['aria-label'], 'ग्राहकों का बकाया');
  const sample = async (app, index) => app.get('demo').children[index].onclick();
  await sample(reopened, 2);
  assert.match(reopened.get('heard').textContent, /१०० रुपये/);
  assert.equal(reopened.get('list').children.length, 1);
  assert.equal(reopened.get('receipt-balance').textContent, '₹200');
  reopened.get('lang').value = 'te';
  reopened.get('lang').onchange();
  await sample(reopened, 1);
  assert.match(reopened.get('heard').textContent, /ఎంత బాకీ/);
  assert.match(reopened.get('msg').textContent, /Sharma Ji బాకీ ₹200/);
  practice.allowClear();
  await practice.get('clear').onclick();
  assert.deepEqual(practice.entries(), []);
  assert.equal(shop.entries()[0].name, 'Anita');
  assert.equal(page(shop.storage).get('lang').value, 'te');

  for (const [locale, name, blocked] of [
    ['hi', 'शर्मा जी', /एक से ज़्यादा राशियाँ/],
    ['te', 'శర్మ గారు', /ఒకటి కంటే ఎక్కువ/]
  ]) {
    const local = page(new Map(), '?practice=1');
    local.get('lang').value = locale;
    local.get('lang').onchange();
    const example = local.get('demo').children[0].children[1];
    assert.equal(example.lang, locale);
    assert.match(example.textContent, new RegExp(name.slice(0, 3)));
    await sample(local, 0);
    await sample(local, 2);
    await sample(local, 1);
    assert.match(local.get('msg').textContent, /₹200/);
    assert.equal(local.entries()[0].name, name);
    assert.equal(local.get('list').children.length, 1);
    await sample(local, 7);
    assert.match(local.get('msg').textContent, blocked);
    assert.equal(local.entries().length, 2);
    await sample(local, 5);
    assert.equal(KhataCore.balanceOf(local.entries(), KhataCore.key(name)), 300);
  }

  const ambiguous = page(new Map(), '?practice=1');
  await ambiguous.submit('Sharma Ji', 'add', '300');
  await ambiguous.submit('शर्मा जी', 'add', '400');
  ambiguous.get('lang').value = 'te';
  ambiguous.get('lang').onchange();
  await sample(ambiguous, 2);
  assert.equal(ambiguous.entries().length, 2);
  assert.equal(ambiguous.get('review').hidden, false);
  assert.equal(ambiguous.get('review-account').hidden, false);
});

test('uncertain microphone results cannot save, confirm, correct or undo a ledger entry', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  const dictate = async (transcript, confidence, isFinal = true) => {
    app.get('mic').onclick();
    return active.onresult({ results: [Object.assign([{ transcript, confidence }], { isFinal })] });
  };
  await dictate('Sharma ji took 500', 0.35);
  assert.equal(app.entries().length, 0);
  assert.match(app.get('msg').textContent, /Nothing changed/);
  assert.equal(app.get('edit-heard').hidden, false);
  app.get('edit-heard').onclick();
  assert.equal(app.get('transcript-input').value, 'Sharma ji took 500');
  await dictate('Sharma ji took 500', 0.92);
  assert.equal(app.entries().length, 1);
  const saved = app.storage.get('khata-practice');
  await dictate('Sharma ji paid 1000', 0.95);
  assert.equal(app.get('review').hidden, false);
  await dictate('change amount to 100', 0.30);
  assert.equal(app.get('review').hidden, false);
  assert.equal(app.storage.get('khata-practice'), saved);
  await dictate('confirm', 0.4);
  assert.equal(app.get('review').hidden, false);
  assert.equal(app.storage.get('khata-practice'), saved);
  await dictate('discard draft', 0.9);
  await dictate('undo', 0.9);
  assert.equal(app.get('undo-review').hidden, false);
  await dictate('confirm undo', 0);
  assert.equal(app.get('undo-review').hidden, false);
  assert.equal(app.storage.get('khata-practice'), saved);
  await dictate('confirm undo', 0.9);
  assert.equal(app.entries().length, 0);
});

test('interim and low-confidence speech cannot write during hands-free use', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  app.get('hands-free').onclick();
  await active.onresult({ results: [Object.assign([{ transcript: 'Ravi took 500', confidence: 0.99 }], { isFinal: false })] });
  assert.equal(app.entries().length, 0);
  await active.onresult({ results: [Object.assign([{ transcript: 'Ravi took 500', confidence: 0.3 }], { isFinal: true })] });
  assert.equal(app.entries().length, 0);
  assert.equal(app.get('hands-free').textContent, 'Start hands-free');
  assert.equal(app.get('manual').open, true);
  app.finishReadback();
  assert.equal(app.timer(), null);
});

test('voice and typed aggregate balance queries preserve drafts and never net unrelated advances', async () => {
  const app = page(new Map(), '?practice=1');
  await app.submit('Ravi', 'add', '300.05');
  await app.submit('Meera', 'pay', '50');
  await app.submit('Ravi', 'pay', '100.01');
  assert.match(app.get('outstanding').textContent, /₹200.04 due · ₹50 in advances/);
  const before = app.storage.get('khata-practice');
  await app.speak('Ravi paid 1000');
  assert.equal(app.get('review').hidden, false);
  for (const query of ['total outstanding', 'सबका कितना बाकी है', 'అందరి బాకీ ఎంత']) {
    await app.speak(query);
    assert.match(app.get('msg').textContent, /₹200.04 due · ₹50 in advances/);
    assert.equal(app.get('review').hidden, false);
    assert.equal(app.storage.get('khata-practice'), before);
  }
  await app.speak('discard draft');
  await app.speak('Ravi balance');
  assert.match(app.get('msg').textContent, /₹200.04/);
  assert.equal(app.storage.get('khata-practice'), before);
  const reopened = page(app.storage, '?practice=1');
  assert.match(reopened.get('outstanding').textContent, /₹200.04 due · ₹50 in advances/);
});

test('spoken fractional repayments with explicit payment methods remain on the saved account', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  await app.submit('Ravi', 'add', '500');
  app.get('mic').onclick();
  await active.onresult({results: [[{transcript: 'Ravi paid paune do sau in cash', confidence: 0.9}]]});
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.get('receipt-balance').textContent, '₹325');
  assert.equal(app.entries().length, 2);
  assert.equal(KhataCore.customerBalances(app.entries()).size, 1);
});

test('unsafe payment direction and money unit commands cannot open a financial draft or alter storage', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  await app.submit('Ravi', 'add', '500');
  const before = app.storage.get('khata-practice');
  for (const text of ['Ravi paid 100 to Anil', 'Ravi paid 100 dollars', 'Ravi paid 100 paise', 'Ravi paid 100 yesterday', 'Ravi paid 100 right']) {
    app.get('mic').onclick();
    await active.onresult({results: [[{transcript: text, confidence: 0.98}]]});
    assert.equal(app.get('review').hidden, true);
    assert.equal(app.storage.get('khata-practice'), before);
    await app.speak(text);
    assert.equal(app.get('review').hidden, true);
    assert.equal(app.storage.get('khata-practice'), before);
  }
});

test('corrupted stored ledgers are refused without overwriting their original bytes', async () => {
  const row = { name: 'Ravi', key: 'ravi', type: 'add', amount: 100, ts: 1234567890000 };
  const variants = [
    [{ ...row, amount: 12.345 }],
    [{ ...row, key: 'another' }],
    [{ ...row, name: ' ' }],
    [{ ...row, previous: { name: 'Ravi', type: 'pay', amount: 0.001 } }],
    [{ ...row, editedAt: 'yesterday' }],
    [{ ...row, amount: 30000000000000 }, { ...row, amount: 30000000000000 }]
  ];
  for (const entries of variants) {
    for (const data of [entries, { version: 2, entries, aliases: [] }]) {
      const raw = JSON.stringify(data);
      const storage = new Map([['khata', raw]]);
      const app = page(storage);
      assert.equal(app.get('storage').hidden, false, raw);
      await app.submit('Ravi', 'pay', '10');
      assert.equal(storage.get('khata'), raw);
      await app.speak('Ravi balance');
      assert.match(app.get('msg').textContent, /storage is unavailable/);
      const fresh = page();
      fresh.allowClear();
      await fresh.restore(JSON.stringify({ version: 2, entries, aliases: [] }));
      assert.equal(fresh.storage.has('khata'), false);
      assert.match(fresh.get('msg').textContent, /valid Voice Khata backup/);
    }
  }
});

test('valid corrected and legacy records still load and restore exactly', async () => {
  const entries = [{ name: 'Ravi Ji', key: 'ravi', type: 'add', amount: 0.29, ts: 1234567890000,
    previous: { name: 'Ravi', type: 'add', amount: 0.30 }, editedAt: 1234567890001 }];
  const app = page(new Map([['khata', JSON.stringify(entries)]]));
  assert.equal(app.get('storage').hidden, true);
  await app.speak('Ravi balance');
  assert.match(app.get('msg').textContent, /₹0.29/);
  const fresh = page();
  fresh.allowClear();
  await fresh.restore(await app.backup());
  assert.deepEqual(fresh.entries(), entries);
});

test('full settlement requires review, uses the exact saved balance, and cancels on concurrent changes', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  await app.submit('Ravi', 'add', '500.25');
  await app.submit('Ravi', 'pay', '100.05');
  const initial = app.storage.get('khata-practice');
  app.get('mic').onclick();
  await active.onresult({results: [[{transcript: 'Settle balance for Ravi', confidence: 0.95}]]});
  assert.equal(app.get('review').hidden, false);
  assert.match(app.get('review-entry').textContent, /Ravi.*₹400.2/);
  assert.match(app.get('review-balance').textContent, /₹0/);
  assert.equal(app.storage.get('khata-practice'), initial);
  const other = page(app.storage, '?practice=1');
  await other.submit('Ravi', 'pay', '50');
  const changed = app.storage.get('khata-practice');
  await app.speak('confirm');
  assert.equal(app.storage.get('khata-practice'), changed);
  assert.equal(app.get('review').hidden, true);
  assert.match(app.get('msg').textContent, /balance changed/i);
  await app.speak('Settle balance for Ravi');
  assert.match(app.get('review-entry').textContent, /₹350.2/);
  await app.speak('confirm');
  assert.equal(KhataCore.balanceOf(app.entries(), 'ravi'), 0);
  assert.equal(app.entries().length, 4);
  const settled = app.storage.get('khata-practice');
  await app.speak('Settle balance for Ravi');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.storage.get('khata-practice'), settled);
  await app.speak('Settle balance for Unknown');
  assert.equal(app.get('review').hidden, true);
  assert.equal(app.storage.get('khata-practice'), settled);
});

test('settlement respects existing drafts, linked names, advances and localized commands', async () => {
  const app = page();
  await app.submit('Ravi', 'add', '500');
  await app.submit('Meera', 'pay', '50');
  app.allowClear();
  await app.link('रवि', 'Ravi');
  await app.speak('Ravi paid 100');
  const draft = app.get('review-entry').textContent;
  await app.speak('रवि का पूरा बकाया जमा करें');
  assert.equal(app.get('review-entry').textContent, draft);
  await app.speak('discard draft');
  const before = app.storage.get('khata');
  await app.speak('Settle balance for Meera');
  assert.match(app.get('msg').textContent, /advance of ₹50/);
  assert.equal(app.storage.get('khata'), before);
  await app.speak('रवि का पूरा बकाया जमा करें');
  assert.match(app.get('review-entry').textContent, /Ravi.*₹500/);
  assert.equal(app.storage.get('khata'), before);
  await app.speak('confirm');
  assert.equal(KhataCore.balanceOf(app.entries(), 'ravi'), 0);
  assert.equal(KhataCore.balanceOf(app.entries(), 'meera'), -50);
});

test('a complete unrelated transaction cannot replace an open financial review', async () => {
  const app = page();
  await app.submit('Ravi', 'add', '500');
  await app.speak('Ravi paid 100');
  const original = app.get('review-entry').textContent;
  const before = app.storage.get('khata');
  for (const text of ['Meera took 600', 'Ravi paid 250', 'रमेश ने 500 रुपये दिए', 'రమేష్ కి 300 రూపాయలు అప్పు రాయి']) {
    await app.speak(text);
    assert.equal(app.get('review-entry').textContent, original);
    assert.equal(app.storage.get('khata'), before);
  }
  await app.speak('change amount to 75');
  await app.speak('confirm');
  assert.equal(KhataCore.balanceOf(app.entries(), 'ravi'), 425);
  assert.equal(app.entries().length, 2);
});

test('a rejected storage write retains the exact reviewed entry for a safe retry', async () => {
  class FailingStorage extends Map {
    set(key, value) {
      if (this.fail && key === 'khata') throw Error('Quota exceeded');
      return super.set(key, value);
    }
  }
  const storage = new FailingStorage();
  const app = page(storage);
  await app.submit('Ravi', 'add', '500');
  await app.speak('Ravi paid 125.05');
  const original = app.get('review-entry').textContent;
  const before = storage.get('khata');
  storage.fail = true;
  await app.speak('confirm');
  assert.equal(app.get('review').hidden, false);
  assert.equal(app.get('review-entry').textContent, original);
  assert.equal(storage.get('khata'), before);
  assert.match(app.get('msg').textContent, /Could not save/);
  storage.fail = false;
  await app.speak('confirm');
  assert.equal(app.entries().length, 2);
  assert.equal(KhataCore.balanceOf(app.entries(), 'ravi'), 374.95);
  assert.equal(app.get('review').hidden, true);
});

test('customer search supports linked script spellings without changing balances or storage', async () => {
  const app = page();
  await app.submit('Ravi', 'add', '500');
  await app.submit('Meera', 'add', '200');
  app.allowClear();
  await app.link('रवि', 'Ravi');
  const before = app.storage.get('khata');
  const search = app.get('customer-search');
  for (const query of ['rav', 'रवि']) {
    search.value = query;
    search.oninput();
    assert.equal(app.get('list').children.length, 1);
    assert.equal(app.get('list').children[0].children[0].children[0].textContent, 'Ravi');
    assert.match(app.get('outstanding').textContent, /₹700 due/);
  }
  search.value = 'missing';
  search.oninput();
  assert.equal(app.get('list').children[0].children[0].textContent, 'No matching customers');
  search.value = '';
  search.oninput();
  assert.equal(app.get('list').children.length, 2);
  assert.equal(app.storage.get('khata'), before);
});

test('private customer statement includes only selected account and exact linked-name transactions', async () => {
  const app = page();
  await app.submit('Ravi', 'add', '500.25');
  await app.submit('रवि', 'pay', '125.05');
  await app.submit('Meera', 'add', '999');
  app.allowClear();
  await app.link('रवि', 'Ravi');
  const before = app.storage.get('khata');
  app.get('list').children[0].children[0].children[0].onclick();
  assert.equal(app.get('history-statement').hidden, false);
  app.get('history-statement').onclick();
  assert.equal(app.get('statement-preview').hidden, false);
  const statement = app.get('statement-text').value;
  assert.match(statement, /Ravi/);
  assert.match(statement, /Transactions: 2/);
  assert.match(statement, /Total credit: ₹500.25/);
  assert.match(statement, /Total repayments: ₹125.05/);
  assert.match(statement, /Amount due: ₹375.2/);
  assert.equal(statement.includes('Meera'), false);
  assert.equal(statement.includes('999'), false);
  assert.equal(app.storage.get('khata'), before);
  const other = page(app.storage);
  await other.submit('Ravi', 'pay', '25');
  app.notifyStorage();
  assert.equal(app.get('statement-preview').hidden, true);
  app.get('history-statement').onclick();
  assert.match(app.get('statement-text').value, /Amount due: ₹350.2/);
  app.get('statement-close').onclick();
  assert.equal(app.get('statement-text').value, '');
  const practice = page(new Map(), '?practice=1');
  await practice.submit('Ravi', 'add', '100');
  practice.get('list').children[0].children[0].children[0].onclick();
  assert.equal(practice.get('history-statement').hidden, true);
});

test('near-name sales ask for review on transposition, shared given name and alias misspelling', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  await app.submit('Sharma Ji', 'add', '300');
  await app.submit('Ravi Kumar', 'add', '100');
  await app.submit('Ravi Reddy', 'add', '200');
  app.allowClear();
  await app.link('Ramesh', 'Sharma Ji');
  const before = app.storage.get('khata-practice');
  for (const [text, firstChoice] of [
    ['Shrama ji took 50', 'Sharma Ji'],
    ['Rames took 50', 'Sharma Ji'],
    ['Ravi took 50', 'Ravi Reddy']
  ]) {
    app.get('mic').onclick();
    await active.onresult({results: [[{transcript: text, confidence: 0.98}]]});
    assert.equal(app.get('review').hidden, false, text);
    assert.equal(app.get('review-customers').children[0].textContent, '1. ' + firstChoice, text);
    assert.equal(app.storage.get('khata-practice'), before, text);
    await app.speak('discard draft');
  }
  await app.speak('Rames balance');
  assert.equal(app.get('balance-choice-buttons').children[0].textContent, '1. Sharma Ji');
  await app.speak('use customer one');
  assert.match(app.get('msg').textContent, /Sharma Ji owes ₹300/);
  assert.equal(app.storage.get('khata-practice'), before);
});

test('confirmation-first voice mode persists and protects clear speech across tabs', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  const second = page(app.storage, '?practice=1', Recognition);
  const toggle = app.get('always-review');
  assert.equal(toggle.checked, false);
  toggle.checked = true;
  toggle.onchange();
  assert.match(app.get('review-mode-note').textContent, /every spoken sale and repayment/);
  const dictate = async (target, text) => {
    target.get('mic').onclick();
    await active.onresult({results: [[{transcript: text, confidence: 0.98}]]});
  };
  await dictate(second, 'Ravi took 500');
  assert.equal(second.entries().length, 0);
  assert.equal(second.get('review').hidden, false);
  await dictate(second, 'confirm');
  assert.equal(second.entries().length, 1);
  await dictate(second, 'Ravi paid 100');
  assert.equal(second.entries().length, 1);
  await dictate(second, 'confirm');
  assert.equal(KhataCore.balanceOf(second.entries(), 'ravi'), 400);
  const reopened = page(app.storage, '?practice=1', Recognition);
  assert.equal(reopened.get('always-review').checked, true);
  toggle.checked = false;
  toggle.onchange();
  reopened.notifyStorage('voice-khata-confirm-all', 'off');
  assert.equal(reopened.get('always-review').checked, false);
  await dictate(reopened, 'Ravi paid 50');
  assert.equal(KhataCore.balanceOf(reopened.entries(), 'ravi'), 350);
  assert.equal(reopened.get('review').hidden, true);
});

test('natural payment context stays on the intended customer without creating other accounts', async () => {
  let active;
  class Recognition { start() { active = this; } abort() {} }
  const app = page(new Map(), '?practice=1', Recognition);
  await app.submit('Ravi', 'add', '500');
  app.get('mic').onclick();
  await active.onresult({results: [[{transcript: 'Ravi paid only ₹100 with UPI today', confidence: 0.98}]]});
  assert.equal(KhataCore.balanceOf(app.entries(), 'ravi'), 400);
  assert.equal(KhataCore.customerBalances(app.entries()).size, 1);
  assert.equal(app.get('review').hidden, true);
  const saved = app.storage.get('khata-practice');
  await app.speak('Ravi paid 100 after discount');
  assert.equal(app.storage.get('khata-practice'), saved);
  assert.equal(app.get('review').hidden, true);
});

test('replayable journal retains repeated corrections, undo and links through backup restore', async () => {
  const app = page();
  await app.submit('Ravi','add','500.25');
  app.correct(0); await app.submit('Ravi','add','450');
  app.correct(0); await app.submit('Ravi','add','425');
  app.allowClear(); await app.link('रवि','Ravi');
  await app.submit('रवि','pay','100'); await app.handle('undo');
  const stored = JSON.parse(app.storage.get('khata'));
  assert.equal(stored.version,3);
  assert.deepEqual(stored.journal.events.map(e=>e.kind),['add','correct','correct','link','add','undo']);
  assert.equal(stored.journal.events[1].before.amount,500.25);
  assert.equal(stored.journal.events[2].before.amount,450);
  assert.equal(stored.journal.events.at(-1).before.amount,100);
  assert.equal(app.entries().length,1);
  assert.equal(KhataCore.balanceOf(app.entries(),'ravi'),425);
  assert.match(app.get('audit-list').children[0].textContent,/Undone.*₹100/);
  assert.match(app.get('audit-summary').textContent,/Recorded changes: 6/);
  const fresh = page(); fresh.allowClear(); await fresh.restore(await app.backup());
  assert.deepEqual(JSON.parse(fresh.storage.get('khata')),stored);
  await fresh.speak('रवि balance'); assert.match(fresh.get('msg').textContent,/₹425/);
  await fresh.get('alias-list').children[0].children[0].onclick();
  assert.equal(JSON.parse(fresh.storage.get('khata')).journal.events.at(-1).kind,'unlink');
});
test('legacy migration and corrupted replay preserve original storage', async () => {
  const original=[{name:'Ravi',key:'ravi',amount:100,type:'add',ts:1234567890000}];
  const app=page(new Map([['khata',JSON.stringify({version:2,entries:original,aliases:[]})]]));
  assert.match(app.get('audit-summary').textContent,/Starting records: 1/);
  await app.submit('Ravi','pay','25');
  const good=JSON.parse(app.storage.get('khata'));
  assert.deepEqual(good.journal.baseline.entries,original);
  assert.equal(good.journal.events.length,1);
  for(const corrupt of [
    {...good,entries:[{...good.entries[0],amount:999},good.entries[1]]},
    {...good,journal:{...good.journal,events:[]}},
    {...good,journal:{...good.journal,events:[{...good.journal.events[0],index:99}]}}
  ]){
    const raw=JSON.stringify(corrupt),storage=new Map([['khata',raw]]),broken=page(storage);
    assert.equal(broken.get('storage').hidden,false);
    await broken.submit('Ravi','pay','10'); assert.equal(storage.get('khata'),raw);
    const fresh=page();fresh.allowClear();await fresh.restore(raw);assert.equal(fresh.storage.has('khata'),false);
  }
});
test('undo history cannot be silently replaced by a backup in an apparently empty ledger', async () => {
  const app=page();await app.submit('Ravi','add','100');await app.handle('undo');
  assert.equal(app.entries().length,0);
  const old=app.storage.get('khata'),other=page();await other.submit('Meera','add','50');
  app.allowClear();await app.restore(await other.backup());assert.equal(app.storage.get('khata'),old);
  await app.get('clear').onclick();await app.restore(await other.backup());assert.equal(app.entries()[0].name,'Meera');
});

test('corrupt active snapshot can be exported and rebuilt only with explicit journal recovery confirmation', async () => {
  const app=page();await app.submit('Ravi','add','500');await app.submit('Ravi','pay','125.05');
  const good=JSON.parse(app.storage.get('khata'));
  const corrupt=JSON.stringify({...good,entries:[{...good.entries[0],amount:999},good.entries[1]]});
  const storage=new Map([['khata',corrupt]]), broken=page(storage);
  assert.equal(broken.get('storage-recovery').hidden,false);
  assert.equal(await broken.rawBackup(),corrupt);
  await broken.get('recover-journal').onclick();
  assert.equal(storage.get('khata'),corrupt);
  assert.match(broken.confirmation(),/Candidate: 2 transactions/);
  broken.allowClear();await broken.get('recover-journal').onclick();
  assert.deepEqual(JSON.parse(storage.get('khata')),good);
  assert.equal(broken.get('storage-recovery').hidden,true);
  assert.match(broken.get('msg').textContent,/Ledger rebuilt/);
  const invalid=JSON.stringify({...good,journal:{...good.journal,events:[{...good.journal.events[0],index:99}]}});
  storage.set('khata',invalid);broken.notifyStorage();
  await broken.get('recover-journal').onclick();
  assert.equal(storage.get('khata'),invalid);
  assert.match(broken.get('msg').textContent,/No valid journal recovery/);
});
test('clear and recovery refuse stale confirmation without discarding existing drafts', async () => {
  const app=page();await app.submit('Ravi','add','100');await app.speak('Ravi paid 25');
  const other=page();await other.submit('Meera','add','200');const changed=other.storage.get('khata');
  app.allowClear();app.onConfirm(()=>app.storage.set('khata',changed));
  await app.get('clear').onclick();
  assert.equal(app.storage.get('khata'),changed);
  assert.equal(app.get('review').hidden,false);
  assert.match(app.get('msg').textContent,/Nothing was overwritten/);
  const good=JSON.parse(changed), corrupt=JSON.stringify({...good,entries:[]});
  app.storage.set('khata',corrupt);app.notifyStorage();
  await app.get('recover-journal').onclick();
  assert.equal(app.storage.get('khata'),changed);
  assert.match(app.get('msg').textContent,/Nothing was overwritten/);
});
test('oversized imports are rejected before reading the file',async()=>{
  const app=page();let read=false;
  await app.get('backup-file').onchange({target:{files:[{size:8*1024*1024+1,text:async()=>{read=true;return '{}';}}]}});
  assert.equal(read,false);assert.equal(app.storage.has('khata'),false);
  assert.match(app.get('msg').textContent,/8 MiB import limit/);
});

test('speech alternatives with conflicting customer, amount or action never execute automatically', async () => {
  let active; class Recognition {start(){active=this;} abort(){}}
  const app=page(new Map(),'?practice=1',Recognition);
  await app.submit('Ravi','add','500');
  const before=app.storage.get('khata-practice');
  const dictate=async options=>{app.get('mic').onclick();return active.onresult({results:[options]});};
  for(const pair of [
    ['Ravi paid 100','Ravi paid 200'],
    ['Ravi paid 100','Meera paid 100'],
    ['Ravi paid 100','Ravi took 100']
  ]){
    await dictate([{transcript:pair[0],confidence:.9},{transcript:pair[1],confidence:.84}]);
    assert.equal(active.maxAlternatives,3);
    assert.equal(app.storage.get('khata-practice'),before);
    assert.equal(app.get('speech-choices').hidden,false);
    assert.equal(app.get('speech-choice-buttons').children.length,2);
    app.get('speech-choice-buttons').children[1].onclick();
    assert.equal(app.get('transcript-input').value,pair[1]);
    assert.equal(app.storage.get('khata-practice'),before);
    assert.equal(app.get('review').hidden,true);
  }
  await dictate([{transcript:'Ravi paid 100'},{transcript:'Ravi paid 200'}]);
  assert.equal(app.storage.get('khata-practice'),before);
  app.get('speech-choice-buttons').children[0].onclick();
  await app.get('transcript-form').onsubmit({preventDefault(){}});
  assert.equal(app.get('review').hidden,false);
  assert.equal(app.storage.get('khata-practice'),before);
  await dictate([{transcript:'confirm',confidence:.9},{transcript:'discard draft',confidence:.85}]);
  assert.equal(app.get('review').hidden,false);
  assert.equal(app.storage.get('khata-practice'),before);
  await dictate([{transcript:'confirm',confidence:.99}]);
  assert.equal(KhataCore.balanceOf(app.entries(),'ravi'),400);
  assert.equal(app.get('speech-choices').hidden,true);
});
test('equivalent speech hypotheses and weak alternatives preserve the fast path',async()=>{
  let active;class Recognition{start(){active=this;}abort(){}}
  const app=page(new Map(),'?practice=1',Recognition);
  const dictate=async options=>{app.get('mic').onclick();return active.onresult({results:[options]});};
  await dictate([{transcript:'Ravi took 500',confidence:.92},{transcript:'Ravi took five hundred',confidence:.86}]);
  assert.equal(app.entries().length,1);
  await dictate([{transcript:'Ravi paid 100',confidence:.94},{transcript:'Ravi paid 200',confidence:.3}]);
  assert.equal(app.entries().length,2);
  assert.equal(KhataCore.balanceOf(app.entries(),'ravi'),400);
  assert.equal(app.get('speech-choices').hidden,true);
});

test('failed storage refresh hides previously verified balances and restores them after recovery', async () => {
  const app=page();await app.submit('Ravi','add','500');
  const good=app.storage.get('khata');
  assert.equal(app.get('outstanding').hidden,false);
  app.storage.set('khata','{broken');app.notifyStorage();
  assert.equal(app.get('storage').hidden,false);
  for(const id of ['list','outstanding','today','history','audit-history','receipt']) assert.equal(app.get(id).hidden,true,id);
  assert.equal(app.get('outstanding').textContent,'');
  app.focus();assert.equal(app.get('today').textContent,'');
  app.storage.set('khata',good);app.notifyStorage();
  assert.equal(app.get('list').hidden,false);
  assert.match(app.get('outstanding').textContent,/₹500 due/);
});
test('journal replay rejects a historical total outside the safe paise range even after undo',async()=>{
  const large={name:'Ravi',key:'ravi',type:'add',amount:30000000000000,ts:1234567890000};
  const other={...large,name:'Meera',key:'meera'};
  const audit={baseline:{entries:[large],aliases:[]},events:[
    {kind:'add',ts:large.ts,index:1,after:other},
    {kind:'undo',ts:large.ts,index:1,before:other}
  ]};
  const raw=JSON.stringify({version:3,entries:[large],aliases:[],journal:audit});
  const app=page(new Map([['khata',raw]]));
  assert.equal(app.get('storage').hidden,false);
  app.allowClear();await app.get('recover-journal').onclick();
  assert.equal(app.storage.get('khata'),raw);
  assert.match(app.get('msg').textContent,/No valid journal recovery/);
  const fresh=page();fresh.allowClear();await fresh.restore(raw);
  assert.equal(fresh.storage.has('khata'),false);
});
test('conflicting spoken customer choices and invalid recognizer confidence cannot select or save',async()=>{
  let active;class Recognition{start(){active=this;}abort(){}}
  const app=page(new Map(),'?practice=1',Recognition);
  await app.submit('Ravi','add','500');await app.submit('Meera','add','300');
  await app.speak('Unknown paid 100');
  const before=app.storage.get('khata-practice');
  const original=app.get('review-entry').textContent;
  const dictate=async options=>{app.get('mic').onclick();return active.onresult({results:[options]});};
  await dictate([{transcript:'use customer one',confidence:.92},{transcript:'use customer two',confidence:.87}]);
  assert.equal(app.get('speech-choices').hidden,false);
  assert.equal(app.get('review-entry').textContent,original);
  assert.equal(app.storage.get('khata-practice'),before);
  for(const confidence of [-1,NaN,Infinity,1.5]){
    await dictate([{transcript:'confirm',confidence}]);
    assert.equal(app.get('review-entry').textContent,original);
    assert.equal(app.storage.get('khata-practice'),before);
  }
});

test('customer filters, sorting and bounded pages preserve exact global totals',async()=>{
  const rows=Array.from({length:65},(_,i)=>({name:'Customer '+String(i).padStart(2,'0'),key:'customer'+String(i).padStart(2,'0'),type:i%2?'pay':'add',amount:i===0?0:i,ts:1234567890000+i}));
  const raw=JSON.stringify({version:2,entries:rows,aliases:[]});
  const app=page(new Map([['khata',raw]]));
  const list=app.get('list'), filter=app.get('customer-filter'), sort=app.get('customer-sort');
  const total=app.get('outstanding').textContent;
  assert.equal(list.children.length,30);assert.equal(app.get('customer-more').hidden,false);
  app.get('customer-more').onclick();assert.equal(list.children.length,60);
  app.get('customer-more').onclick();assert.equal(list.children.length,65);assert.equal(app.get('customer-more').hidden,true);
  filter.value='due';filter.onchange();sort.value='due';sort.onchange();
  assert.equal(list.children.length,30);
  assert.equal(list.children[0].children[0].children[0].textContent,'Customer 64');
  assert.match(app.get('customer-count').textContent,/30 of 32/);
  filter.value='advance';filter.onchange();assert.match(app.get('customer-count').textContent,/30 of 32/);
  filter.value='settled';filter.onchange();assert.equal(list.children.length,1);
  assert.equal(list.children[0].children[0].children[0].textContent,'Customer 00');
  assert.equal(app.get('outstanding').textContent,total);
  assert.equal(app.storage.get('khata'),raw);
});

test('spoken period reports remain read-only, preserve drafts and update at midnight',async()=>{
  const app=page();
  app.setClock(new Date(2026,10,30,23,59));
  await app.submit('Ravi','add','500.25');
  app.setClock(new Date(2026,11,1,10));
  await app.submit('Ravi','pay','100.05');
  await app.speak('Ravi paid 200');
  const raw=app.storage.get('khata'), draft=app.get('review-entry').textContent;
  await app.speak('weekly total');
  assert.match(app.get('report-result').textContent,/Credit given ₹500.25, repayments ₹100.05 · 2 transactions/);
  await app.speak('this month total');
  assert.match(app.get('report-result').textContent,/Credit given ₹0, repayments ₹100.05 · 1 transactions/);
  await app.speak("yesterday's total");
  assert.match(app.get('report-result').textContent,/Credit given ₹500.25, repayments ₹0 · 1 transactions/);
  assert.equal(app.get('review-entry').textContent,draft);
  assert.equal(app.storage.get('khata'),raw);
  app.setClock(new Date(2026,11,2));app.focus();
  assert.match(app.get('report-result').textContent,/Credit given ₹0, repayments ₹100.05 · 1 transactions/);
  app.get('report-period').value='week';app.get('report-period').onchange();
  assert.match(app.get('report-result').textContent,/2 transactions/);
  app.storage.set('khata','{broken');app.notifyStorage();
  assert.equal(app.get('period-reports').hidden,true);
  assert.equal(app.get('report-result').textContent,'');
});

test('reminder preview uses the exact selected account and independently chosen recipient language',async()=>{
  const app=page();
  await app.submit('Ravi','add','500.25');await app.submit('Ravi','pay','100.05');await app.submit('Meera','add','900');
  const before=app.storage.get('khata');
  await app.speak('prepare payment reminder for Ravi');
  assert.equal(app.get('reminder-preview').hidden,false);
  assert.match(app.get('reminder-text').value,/Ravi.*₹400.2/);
  assert.equal(app.get('reminder-text').value.includes('Meera'),false);
  assert.match(app.get('msg').textContent,/Nothing was sent/);
  assert.equal(app.spoken().includes('400'),false);
  app.get('reminder-language').value='te';app.get('reminder-language').onchange();
  assert.match(app.get('reminder-text').value,/నమస్కారం Ravi/);
  assert.equal(app.storage.get('khata'),before);
  await app.speak('prepare reminder for Ravu');
  assert.equal(app.get('reminder-preview').hidden,true);
  assert.match(app.get('msg').textContent,/exact saved customer/);
  await app.speak('prepare reminder for Ravi');
  const other=page(app.storage);await other.submit('Ravi','pay','400.2');
  app.notifyStorage();assert.equal(app.get('reminder-preview').hidden,true);
  await app.speak('prepare reminder for Ravi');
  assert.match(app.get('msg').textContent,/no outstanding payment/);
  assert.equal(app.get('reminder-preview').hidden,true);
});
test('practice reminder is isolated and item quantities leave the ledger unchanged',async()=>{
  const app=page(new Map(),'?practice=1');
  await app.submit('Ravi','add','100');
  const raw=app.storage.get('khata-practice');
  await app.speak('prepare reminder for Ravi');
  assert.equal(app.get('reminder-preview').hidden,false);
  assert.equal(app.get('reminder-download').hidden,true);
  for(const text of ['Ravi took 2 kg rice','Ravi took 2kg rice','Ravi took 2 kg rice 100 rupees']){
    await app.speak(text);assert.equal(app.get('review').hidden,true);
    assert.equal(app.storage.get('khata-practice'),raw);
  }
  assert.equal(app.storage.has('khata'),false);
});

test('previous-month reports and named ambiguous totals are read-only and correct',async()=>{
  const app=page();app.setClock(new Date(2026,10,29));await app.submit('Ravi','add','100.05');
  app.setClock(new Date(2026,11,1));await app.submit('Ravi','pay','25');
  const before=app.storage.get('khata');await app.speak('last month total');
  assert.equal(app.get('report-period').value,'previousMonth');
  assert.match(app.get('report-result').textContent,/Credit given ₹100.05, repayments ₹0 · 1 transactions/);
  await app.speak('last year total');assert.match(app.get('msg').textContent,/No change made/);
  await app.speak('Ravi total');assert.match(app.get('msg').textContent,/No change made/);
  assert.equal(app.storage.get('khata'),before);
});
test('customer statements include running balances and refuse stale one-click downloads',async()=>{
  const app=page();app.setClock(new Date(2026,10,27));await app.submit('Ravi','add','500');
  app.setClock(new Date(2026,10,28));await app.submit('Ravi','pay','600');
  app.setClock(new Date(2026,10,29));await app.submit('Ravi','add','150');
  app.get('list').children[0].children[0].children[0].onclick();
  app.get('history-statement').onclick();
  const lines=app.get('statement-text').value.split('\n');
  assert.match(lines.at(-3),/₹500.*Amount due: ₹500/);
  assert.match(lines.at(-2),/₹600.*Advance: ₹100/);
  assert.match(lines.at(-1),/₹150.*Amount due: ₹50/);
  const other=page(app.storage);await other.submit('Ravi','pay','50');
  app.get('statement-download').onclick();
  assert.match(app.get('statement-text').value,/Amount due: ₹0/);
  assert.equal(app.get('statement-preview').hidden,false);
});

test('encrypted backup UI clears passphrases, validates restore and preserves the journal (mocked crypto boundary)',async()=>{
  const pass='a long unique passphrase';
  const crypto={available:()=>true,passwordValid:s=>s.length>=12,MAX_ENVELOPE:12*1024*1024,
    encrypt:async(plain,password)=>{assert.equal(password,pass);return 'ENVELOPE:'+plain;},
    decrypt:async(raw,password)=>{if(password!==pass||!raw.startsWith('ENVELOPE:'))throw Error('bad');return raw.slice(9);}};
  const submit={preventDefault(){}};
  const app=page(new Map(),'',undefined,crypto);await app.submit('Ravi','add','500');await app.submit('Ravi','pay','100');
  const original=app.storage.get('khata');
  app.get('encrypted-pass').value=pass;app.get('encrypted-repeat').value='different long passphrase';
  await app.get('encrypted-export-form').onsubmit(submit);
  assert.equal(await app.downloaded(),undefined);assert.equal(app.get('encrypted-pass').value,'');
  app.get('encrypted-pass').value=pass;app.get('encrypted-repeat').value=pass;
  await app.get('encrypted-export-form').onsubmit(submit);
  const envelope=await app.downloaded();assert.ok(envelope.startsWith('ENVELOPE:'));
  assert.equal(app.get('encrypted-repeat').value,'');assert.equal(app.storage.get('khata'),original);
  const restored=page(new Map(),'',undefined,crypto);restored.allowClear();
  restored.get('encrypted-file').files=[new Blob([envelope])];
  restored.get('encrypted-restore-pass').value='different long passphrase';
  await restored.get('encrypted-restore-form').onsubmit(submit);
  assert.equal(restored.storage.has('khata'),false);assert.match(restored.get('encrypted-status').textContent,/Could not open/);
  restored.get('encrypted-file').files=[new Blob([envelope])];
  restored.get('encrypted-restore-pass').value=pass;
  await restored.get('encrypted-restore-form').onsubmit(submit);
  assert.deepEqual(JSON.parse(restored.storage.get('khata')),JSON.parse(original));
  assert.equal(restored.get('encrypted-restore-pass').value,'');
  await restored.submit('Meera','add','100');const current=restored.storage.get('khata');
  restored.get('encrypted-file').files=[new Blob([envelope])];restored.get('encrypted-restore-pass').value=pass;
  await restored.get('encrypted-restore-form').onsubmit(submit);
  assert.equal(restored.storage.get('khata'),current);
});
test('encrypted exports are disabled in practice and without Web Crypto',async()=>{
  let calls=0;const crypto={available:()=>true,passwordValid:()=>true,encrypt:async()=>{calls++;return 'bad';}};
  const app=page(new Map(),'?practice=1',undefined,crypto);
  assert.equal(app.get('encrypted-backup').hidden,true);
  await app.get('encrypted-export-form').onsubmit({preventDefault(){}});
  assert.equal(calls,0);
  const unavailable=page();
  assert.equal(unavailable.get('encrypted-export-form').hidden,true);
  assert.equal(unavailable.get('encrypted-restore-form').hidden,true);
});

test('fused Telugu amount writes and daily account queries reconcile the same ledger',async()=>{
  const app=page();app.setClock(new Date(2026,10,27));
  await app.submit('రమేష్','add','100');
  app.setClock(new Date(2026,10,28));
  await app.speak('రమేష్ కి రెండువందల యాభై రూపాయలు అప్పు రాయి');
  assert.match(app.get('review-entry').textContent,/₹250/);
  await app.speak('confirm');
  await app.submit('రమేష్','pay','50');
  const before=app.storage.get('khata');
  await app.speak('రమేష్ ఈరోజు ఎంత చెల్లించాడు');assert.match(app.get('msg').textContent,/repaid ₹50 today/);
  await app.speak('రమేష్ ఈరోజు ఎంత అప్పు తీసుకున్నాడు');assert.match(app.get('msg').textContent,/took credit of ₹250 today/);
  await app.speak('రమేష్ గారి బాకీ ఎంత ఉంది');assert.match(app.get('msg').textContent,/owes ₹300/);
  assert.equal(app.storage.get('khata'),before);
  assert.equal(KhataCore.customerBalances(app.entries()).size,1);
});

test('natural English credit purchases require review and Tenglish balance queries match one account',async()=>{
  const app=page();await app.submit('Ravi','add','100');
  await app.speak('Ravi bought goods worth 250 on credit');
  assert.match(app.get('review-entry').textContent,/Ravi.*₹250/);
  assert.equal(app.entries().length,1);
  await app.speak('confirm');
  await app.speak('Ravi garu entha baki');
  assert.match(app.get('msg').textContent,/Ravi owes ₹350/);
  assert.equal(KhataCore.customerBalances(app.entries()).size,1);
});

test('older Telugu account keys remain valid in legacy and v3 snapshots',async()=>{
  const row={name:'రవి గారి',key:'రవిగారి',type:'add',amount:100,ts:1234567890000};
  const app=page(new Map([['khata',JSON.stringify({version:2,entries:[row],aliases:[]})]]));
  assert.equal(app.get('storage').hidden,true);
  await app.submit('రవి గారి','pay','25');
  const raw=app.storage.get('khata'), reopened=page(app.storage);
  assert.equal(reopened.get('storage').hidden,true);
  assert.match(reopened.get('outstanding').textContent,/₹75 due/);
  assert.equal(app.storage.get('khata'),raw);
  const fresh=page();fresh.allowClear();await fresh.restore(await app.backup());
  assert.deepEqual(fresh.entries(),app.entries());
});
test('focus refresh detects missed cross-tab updates, hides stale review, and removes stale readback text',async()=>{
  const first=page();await first.submit('Ravi','add','500');
  const second=page(first.storage);await second.speak('Ravi balance');
  assert.match(second.get('msg').textContent,/₹500/);
  await second.speak('Ravi paid 100');
  await first.submit('Ravi','pay','50');
  second.focus();
  assert.equal(second.get('review-stale').hidden,false);
  assert.equal(second.get('review-balance').hidden,true);
  await second.speak('confirm');
  assert.equal(second.get('review-stale').hidden,true);
  assert.match(second.get('review-balance').textContent,/₹350/);
  assert.equal(second.entries().length,2);
  await second.speak('confirm');assert.equal(KhataCore.balanceOf(second.entries(),'ravi'),350);
  await second.speak('Ravi balance');
  first.storage.set('khata','{broken');
  second.focus();
  assert.match(second.get('msg').textContent,/storage is unavailable/);
  assert.equal(second.get('outstanding').hidden,true);
});

test('unsupported context never creates a review draft or changes the ledger; advance is recorded against the right account',async()=>{
  const app=page();await app.submit('Ravi','add','50');
  const original=app.storage.get('khata');
  for(const phrase of ['Ravi paid 100 next week','Ravi paid 100 twice','Ravi paid 100 each','Ravi paid 100+50','Ravi paid 100 then Meera','Ravi paid 100 K']){
    await app.speak(phrase);assert.equal(app.get('review').hidden,true,phrase);
    assert.equal(app.storage.get('khata'),original,phrase);
  }
  await app.speak('Ravi paid 100 in advance');
  assert.match(app.get('review-entry').textContent,/Ravi.*₹100/);
  assert.match(app.get('review-balance').textContent,/Advance after save ₹50/);
  await app.speak('confirm');
  assert.equal(KhataCore.balanceOf(app.entries(),'ravi'),-50);
  assert.equal(KhataCore.customerBalances(app.entries()).size,1);
});

test('aging report is localized, read-only, sorted by oldest unpaid credit and hidden on storage failure',async()=>{
  const app=page();app.setClock(new Date(2026,7,1));await app.submit('Ravi','add','500');
  app.setClock(new Date(2026,10,21));await app.submit('Meera','add','1000');
  app.setClock(new Date(2026,10,29));await app.submit('Ravi','pay','100');
  const before=app.storage.get('khata');
  await app.speak('credit aging report');
  assert.equal(app.get('credit-aging').open,true);
  assert.match(app.get('aging-result').textContent,/₹1,400/);
  assert.equal(app.get('aging-table').children[1].children[1].textContent,'₹1,000');
  assert.equal(app.get('aging-table').children[3].children[1].textContent,'₹400');
  app.get('customer-sort').value='age';app.get('customer-sort').onchange();
  assert.equal(app.get('list').children[0].children[0].children[0].textContent,'Ravi');
  app.get('lang').value='te';app.get('lang').onchange();
  assert.match(app.get('aging-label').textContent,/బాకీ/);
  assert.equal(app.storage.get('khata'),before);
  app.storage.set('khata','{broken');app.notifyStorage();
  assert.equal(app.get('credit-aging').hidden,true);
  assert.equal(app.get('aging-table').children.length,0);
});

test('backup is compact, recoverable and inaccessible in practice mode',async()=>{
  const app=page();await app.submit('రవి','add','250');
  const raw=app.storage.get('khata'), exported=await app.backup();
  assert.equal(exported,raw);
  assert.match(app.get('backup-size').textContent,/8 MiB import limit/);
  const fresh=page();fresh.allowClear();await fresh.restore(exported);
  assert.deepEqual(fresh.entries(),app.entries());
  const practice=page(new Map(),'?practice=1');
  assert.equal(practice.get('backup-size').hidden,true);
  practice.get('export').onclick();
  assert.equal(await practice.downloaded(),undefined);
});
test('oversize migration is rejected without losing legacy data or a reviewed entry',async()=>{
  const row={name:'Ravi',key:'ravi',type:'add',amount:100,ts:1234567890000,memo:'అ'.repeat(1400000)};
  const raw=JSON.stringify({version:2,entries:[row],aliases:[]});
  const app=page(new Map([['khata',raw]]));
  assert.equal(app.get('storage').hidden,true);
  assert.match(app.get('backup-size').textContent,/exceeds the restorable backup size/);
  await app.speak('Ravi paid 25');await app.speak('confirm');
  assert.equal(app.storage.get('khata'),raw);
  assert.equal(app.get('review').hidden,false);
  assert.match(app.get('msg').textContent,/exceed the restorable backup size/);
  app.get('export').onclick();
  assert.match(app.get('msg').textContent,/exceeds the restorable backup size/);
});

test('quiet mode silences financial readback across tabs and disables hands-free without changing ledger',async()=>{
  let starts=0,aborts=0;
  class Recognition{start(){starts++;}abort(){aborts++;}}
  const app=page(new Map(),'',Recognition);await app.submit('Ravi','add','500');
  const before=app.storage.get('khata');
  const peer=page(app.storage,'',Recognition);
  peer.get('hands-free').onclick();assert.equal(starts,1);
  app.get('quiet-mode').checked=true;app.get('quiet-mode').onchange();
  peer.notifyStorage('voice-khata-quiet','on');
  assert.equal(aborts,1);assert.equal(peer.get('hands-free').hidden,true);
  const count=peer.speechCount();await peer.speak('Ravi balance');
  assert.equal(peer.speechCount(),count);assert.match(peer.get('msg').textContent,/₹500/);
  peer.get('hands-free').onclick();assert.equal(starts,1);
  assert.equal(app.storage.get('khata'),before);
  const reopened=page(app.storage,'',Recognition);assert.equal(reopened.get('quiet-mode').checked,true);
  app.get('quiet-mode').checked=false;app.get('quiet-mode').onchange();
  peer.notifyStorage('voice-khata-quiet','off');
  await peer.speak('Ravi balance');assert.equal(peer.speechCount(),count+1);
});
test('persistent storage permission is requested only by an explicit action and never in practice',async()=>{
  let requests=0,checks=0;
  const browserStorage={persisted:async()=>{checks++;return false;},persist:async()=>{requests++;return true;}};
  const app=page(new Map(),'',undefined,undefined,browserStorage);
  await Promise.resolve();await Promise.resolve();
  assert.equal(checks,1);assert.equal(requests,0);
  assert.match(app.get('storage-protection').textContent,/not been granted/);
  await app.get('protect-storage').onclick();
  assert.equal(requests,1);assert.match(app.get('storage-protection').textContent,/clearing site data still deletes/);
  assert.equal(app.get('protect-storage').hidden,true);
  const practice=page(new Map(),'?practice=1',undefined,undefined,browserStorage);
  await practice.get('protect-storage').onclick();
  assert.equal(requests,1);assert.equal(checks,1);
  assert.equal(practice.get('storage-protection').hidden,true);
});

test('amount correction is bound to a reviewed transaction and never alters a settlement or question',async()=>{
  const app=page();await app.submit('Ravi','add','500');
  const raw=app.storage.get('khata');
  await app.speak('change amount to 100');assert.equal(app.get('review').hidden,true);
  await app.speak('Ravi paid 200');const review=app.get('review-entry').textContent;
  await app.speak('change amount to 100?');assert.equal(app.get('review-entry').textContent,review);
  await app.speak('discard draft');await app.speak('settle balance for Ravi');
  const settlement=app.get('review-entry').textContent;
  await app.speak('change amount to 100');assert.equal(app.get('review-entry').textContent,settlement);
  assert.equal(app.storage.get('khata'),raw);
});
test('a pending spoken amount cannot move to a different linked account across tabs',async()=>{
  const first=page();await first.submit('Ravi','add','500');await first.submit('Meera','add','200');
  await first.speak('Ravi paid');assert.match(first.get('msg').textContent,/How much/);
  const second=page(first.storage);second.allowClear();await second.link('Ravi','Meera');
  const raw=first.storage.get('khata');
  await first.speak('100 rupees');assert.equal(first.get('review').hidden,true);
  assert.equal(first.storage.get('khata'),raw);
  await first.speak('Ravi paid 100');assert.match(first.get('review-entry').textContent,/Meera.*₹100/);
});
test('hiding a page stops one-shot speech recognition and cancels private audio',async()=>{
  let active,aborts=0;
  class Recognition {start(){active=this;}abort(){aborts++;}}
  const app=page(new Map(),'',Recognition);await app.submit('Ravi','add','500');
  app.get('mic').onclick();const cancelCount=app.cancellations();
  const before=app.storage.get('khata');app.visibility(true);
  assert.equal(aborts,1);assert.ok(app.cancellations()>cancelCount);
  if(active.onresult)await active.onresult({results:[[{transcript:'Ravi paid 100',confidence:0.99}]]});
  assert.equal(app.storage.get('khata'),before);
  assert.equal(app.get('review').hidden,true);
});

test('period report distinguishes opening and closing receivables from unrelated advances',async()=>{
  const app=page();app.setClock(new Date(2026,9,31));
  await app.submit('Ravi','add','100');await app.submit('Meera','pay','200');
  app.setClock(new Date(2026,10,29));await app.submit('Ravi','pay','50');await app.submit('Nila','add','75');
  const before=app.storage.get('khata');await app.speak('this month total');
  const table=app.get('report-position');
  assert.equal(table.children[0].children[1].textContent,'Due ₹100 · Advance ₹200');
  assert.equal(table.children[1].children[1].textContent,'Due ₹125 · Advance ₹200');
  assert.equal(table.children[2].children[1].textContent,'+₹25');
  assert.equal(app.storage.get('khata'),before);
  app.get('lang').value='hi';app.get('lang').onchange();
  assert.match(table.children[0].children[0].textContent,/शुरुआत/);
  app.storage.set('khata','{broken');app.notifyStorage();
  assert.equal(table.children.length,0);
  assert.equal(app.get('report-position-note').textContent,'');
});

test('correction and undo confirmations reject an identical-looking replacement recorded after undo',async()=>{
  const first=page();first.setClock(new Date(2026,10,29,12));await first.submit('Ravi','add','500');
  const second=page(first.storage);second.setClock(new Date(2026,10,29,12));
  first.correct(0);
  await second.handle('undo');await second.submit('Ravi','add','500');
  const raw=first.storage.get('khata');
  await first.submit('Ravi','add','900');
  assert.equal(first.storage.get('khata'),raw);assert.match(first.get('msg').textContent,/changed in another tab/);
  first.get('edit-cancel').onclick();
  await first.speak('undo');
  assert.equal(first.get('undo-review').hidden,false);
  await second.handle('undo');await second.submit('Ravi','add','500');
  const newer=first.storage.get('khata');
  await first.get('undo-confirm').onclick();
  assert.equal(first.storage.get('khata'),newer);
  assert.match(first.get('msg').textContent,/changed in another tab/);
});
test('full settlement review cannot be converted by the edit form or edit button',async()=>{
  const app=page();await app.submit('Ravi','add','500');const raw=app.storage.get('khata');
  await app.speak('settle balance for Ravi');
  assert.equal(app.get('review-edit').hidden,true);
  app.get('review-edit').onclick();
  assert.equal(app.get('review-form').hidden,true);
  app.get('review-input-amount').value='50';app.get('review-form').onsubmit({preventDefault(){}});
  assert.match(app.get('review-entry').textContent,/₹500/);
  assert.equal(app.storage.get('khata'),raw);
  await app.speak('confirm');assert.equal(KhataCore.balanceOf(app.entries(),'ravi'),0);
});
test('a customer-history click refreshes the latest records before showing a balance',async()=>{
  const first=page();await first.submit('Ravi','add','500');
  const button=first.get('list').children[0].children[0].children[0];
  const second=page(first.storage);await second.submit('Ravi','pay','100');
  button.onclick();assert.match(first.get('history-balance').textContent,/₹400/);
  assert.equal(first.get('history-list').children.length,2);
});

test('daily report shows idle days and exports the latest aggregate without customer names',async()=>{
  const app=page();app.setClock(new Date(2026,10,1));await app.submit('Ravi','add','100.25');
  app.setClock(new Date(2026,10,3));await app.submit('Meera','pay','50.01');
  await app.speak('this month total');
  const table=app.get('daily-report-table');
  assert.equal(table.children.length,4);
  assert.deepEqual(table.children[2].children.slice(1).map(c=>c.textContent),['0','0','0']);
  const peer=page(app.storage);peer.setClock(new Date(2026,10,3));await peer.submit('Anita','add','10');
  const raw=app.storage.get('khata');
  app.get('daily-report-export').onclick();
  const csv=await app.downloaded();
  assert.match(csv,/2026-11-03,10\.00,50\.01,2/);
  assert.ok(!csv.includes('Ravi')&&!csv.includes('Meera')&&!csv.includes('Anita'));
  assert.equal(app.storage.get('khata'),raw);
  app.get('lang').value='te';app.get('lang').onchange();
  assert.match(app.get('daily-report-label').textContent,/రోజువారీ/);
  app.storage.set('khata','{broken');app.notifyStorage();
  assert.equal(table.children.length,0);assert.equal(app.get('daily-report-export').hidden,true);
  const practice=page(new Map(),'?practice=1');
  assert.equal(practice.get('daily-report-export').hidden,true);
  practice.get('daily-report-export').onclick();assert.equal(await practice.downloaded(),undefined);
});

test('ambiguous punctuation and oversized transcripts cannot create or overwrite a review',async()=>{
  const app=page();await app.submit('Ravi','add','500');const raw=app.storage.get('khata');
  for(const q of ['Ravi paid 100, Meera','Ravi paid 100; Meera','Ravi paid 100 (Meera)','Ravi paid 100\nMeera','Ravi paid 100 '+'x'.repeat(2048)]){
    await app.speak(q);assert.equal(app.get('review').hidden,true);
    assert.equal(app.storage.get('khata'),raw);
  }
  await app.speak('Ravi paid 100');const review=app.get('review-entry').textContent;
  await app.speak('Meera paid 100\nRavi');
  assert.equal(app.get('review-entry').textContent,review);
  assert.equal(app.storage.get('khata'),raw);
});
