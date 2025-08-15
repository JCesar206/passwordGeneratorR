const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUM = "0123456789";
// Evita caracteres ambiguos por defecto; ajusta si quieres más símbolos
const SYM = "!@#$%^&*()-_=+[]{};:,.?/";

function getRandomInt(max) {
  // CSPRNG cuando sea posible
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

export function generatePassword({
  length = 12,
  useLower = true,
  useUpper = true,
  useNumbers = true,
  useSymbols = false
} = {}) {
  let pool = "";
  const picks = [];

  if (useLower) {
    pool += LOWER;
    picks.push(LOWER[getRandomInt(LOWER.length)]);
  }
  if (useUpper) {
    pool += UPPER;
    picks.push(UPPER[getRandomInt(UPPER.length)]);
  }
  if (useNumbers) {
    pool += NUM;
    picks.push(NUM[getRandomInt(NUM.length)]);
  }
  if (useSymbols) {
    pool += SYM;
    picks.push(SYM[getRandomInt(SYM.length)]);
  }

  if (!pool) return "";

  const remaining = Math.max(0, length - picks.length);
  const chars = [...picks];
  for (let i = 0; i < remaining; i++) {
    chars.push(pool[getRandomInt(pool.length)]);
  }

  // Mezclar (Fisher–Yates)
  for (let i = chars.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}
