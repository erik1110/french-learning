// Helpers for text that mixes Chinese explanation with French.
// Used to decide what a French voice should (and shouldn't) read out.

/** Does this string still hold something a French voice can read out? */
export function hasFrench(text) {
  return /[a-zA-ZÀ-ÿ]/.test(text)
}

/**
 * Pull the French portion out of a mixed zh/fr line so it can be spoken.
 * Drops CJK characters and CJK/fullwidth punctuation, keeps Latin.
 */
export function frenchFromLine(line) {
  return String(line)
    .replace(/[㐀-鿿豈-﫿぀-ヿ]/g, '')
    .replace(/[‘’“”　-〿＀-￯]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
