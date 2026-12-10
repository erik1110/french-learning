// Map a French phrase to the file name of its pre-recorded clip.
//
// Shared by the browser (speech.js, to find the clip) and by
// scripts/collect-speech.mjs (to decide which clips to record), so both sides
// always agree on the name. Keep this file free of browser-only APIs.

/** Text as it is actually spoken: cleaned for speech, apostrophes unified. */
export function normalizeForAudio(text) {
  return String(text)
    .replace(/[’‘ʼ`´]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

// cyrb53: small, fast 53-bit string hash — collisions are negligible at the
// ~10k phrases this site has, and it needs no crypto API.
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

/**
 * File key for an already-cleaned phrase, e.g. "1k3x9z0a2b".
 * voice: 'f' (default, the female voice used site-wide) or 'm' (the male
 * voice used for dialogue lines). Female keys are unchanged so existing
 * clips stay valid; male keys hash a prefixed string.
 */
export function audioKey(cleanedText, voice = 'f') {
  const norm = normalizeForAudio(cleanedText)
  return cyrb53(voice === 'm' ? `m|${norm}` : norm).toString(36)
}

/** Path of the clip, relative to the site root (two-char shard folders). */
export function audioPath(key) {
  return `audio/${key.slice(0, 2)}/${key}.mp3`
}
