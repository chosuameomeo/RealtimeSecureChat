const webcrypto = globalThis.crypto;

function getRandomValues(arr) {
  return globalThis.crypto.getRandomValues(arr);
}

function randomBytes(n) {
  const a = new Uint8Array(n);
  getRandomValues(a);
  return a;
}

export { webcrypto, getRandomValues, randomBytes };

export default {
  webcrypto,
  getRandomValues,
  randomBytes,
};
