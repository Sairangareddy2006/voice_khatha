/* Optional password-protected backup files. No network or third-party crypto. */
(function (root) {
  'use strict';
  const FORMAT = 'voice-khata-encrypted-backup';
  const ITERATIONS = 600000;
  const MAX_PLAIN = 8 * 1024 * 1024;
  const MAX_ENVELOPE = 12 * 1024 * 1024;
  const metadata = { format: FORMAT, version: 1, kdf: 'PBKDF2-SHA256', iterations: ITERATIONS, cipher: 'AES-256-GCM' };
  const available = (engine = globalThis.crypto) => Boolean(engine?.subtle && typeof engine.getRandomValues === 'function');
  const passwordValid = password => typeof password === 'string' && password.length >= 12 && password.length <= 1024;
  const bytes = value => new TextEncoder().encode(value);
  const aad = () => bytes(JSON.stringify(metadata));
  function encode(data) {
    let binary = '';
    for (let i = 0; i < data.length; i += 8192) binary += String.fromCharCode(...data.subarray(i, i + 8192));
    return btoa(binary);
  }
  function decode(value, max) {
    if (typeof value !== 'string' || value.length > 4 * Math.ceil(max / 3) || value.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw Error('Invalid encrypted backup');
    const data = Uint8Array.from(atob(value), char => char.charCodeAt(0));
    if (data.length > max || encode(data) !== value) throw Error('Invalid encrypted backup');
    return data;
  }
  async function derive(engine, password, salt, usage) {
    const material = await engine.subtle.importKey('raw', bytes(password), 'PBKDF2', false, ['deriveKey']);
    return engine.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, material,
      { name: 'AES-GCM', length: 256 }, false, [usage]);
  }
  async function encrypt(plain, password, engine = globalThis.crypto) {
    if (!available(engine) || !passwordValid(password)) throw Error('Invalid encryption request');
    if (typeof plain !== 'string' || plain.length > MAX_PLAIN) throw Error('Backup too large');
    const data = bytes(plain);
    if (data.length > MAX_PLAIN) throw Error('Backup too large');
    const salt = engine.getRandomValues(new Uint8Array(16));
    const iv = engine.getRandomValues(new Uint8Array(12));
    const key = await derive(engine, password, salt, 'encrypt');
    const encrypted = await engine.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(), tagLength: 128 }, key, data);
    return JSON.stringify({ ...metadata, salt: encode(salt), iv: encode(iv), ciphertext: encode(new Uint8Array(encrypted)) });
  }
  async function decrypt(raw, password, engine = globalThis.crypto) {
    if (!available(engine) || !passwordValid(password) || typeof raw !== 'string' || raw.length > MAX_ENVELOPE) throw Error('Invalid decryption request');
    const envelope = JSON.parse(raw);
    if (!envelope || Object.keys(envelope).length !== 8 || Object.keys(metadata).some(key => envelope[key] !== metadata[key])) throw Error('Invalid encrypted backup');
    const salt = decode(envelope.salt, 16), iv = decode(envelope.iv, 12), ciphertext = decode(envelope.ciphertext, MAX_PLAIN + 16);
    if (salt.length !== 16 || iv.length !== 12 || ciphertext.length < 16) throw Error('Invalid encrypted backup');
    const key = await derive(engine, password, salt, 'decrypt');
    const plain = await engine.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: aad(), tagLength: 128 }, key, ciphertext);
    return new TextDecoder('utf-8', { fatal: true }).decode(plain);
  }
  const api = Object.freeze({ available, passwordValid, encrypt, decrypt, MAX_ENVELOPE });
  root.KhataBackupCrypto = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
