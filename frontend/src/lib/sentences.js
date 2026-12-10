// Saved sentences (我的句子): French lines the learner starred anywhere on the
// site, kept for repeated practice.
//
//   fl_sentences [{ id, fr, zh, voice, from, fromLabel, added }]
//
// Practice reuses the spaced-repetition ladder in srs.js under the id
// `sent:<id>`, so saved sentences come back on the same 1-2-4-8… day schedule
// as word cards.

import { forgetCard } from './srs.js'

const K_SENTENCES = 'fl_sentences'

function read() {
  try {
    const v = localStorage.getItem(K_SENTENCES)
    return v ? JSON.parse(v) : []
  } catch {
    return []
  }
}
function write(list) {
  try {
    localStorage.setItem(K_SENTENCES, JSON.stringify(list))
  } catch {
    /* storage full / unavailable — ignore */
  }
}

const listeners = new Set()
function notify() {
  for (const fn of listeners) fn()
}

/** Re-render on any change (save / remove from any component). */
export function subscribeSentences(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const norm = (s) => String(s).trim().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').toLowerCase()

export function getSentences() {
  return read()
}

export function findSentence(fr) {
  const n = norm(fr)
  return read().find((s) => norm(s.fr) === n) || null
}

/** SRS id for a saved sentence. */
export const srsId = (s) => `sent:${s.id}`

/**
 * Save or unsave a sentence. Returns true when it is now saved.
 * from / fromLabel: where it was saved (a route path and a short label), so the
 * list can link back to its context.
 */
export function toggleSentence({ fr, zh = '', voice = 'f', from = '', fromLabel = '' }) {
  const list = read()
  const existing = findSentence(fr)
  if (existing) {
    write(list.filter((s) => s.id !== existing.id))
    forgetCard(srsId(existing))
    notify()
    return false
  }
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
  list.unshift({ id, fr: String(fr).trim(), zh, voice, from, fromLabel, added: new Date().toISOString() })
  write(list)
  notify()
  return true
}

export function removeSentence(id) {
  const s = read().find((x) => x.id === id)
  if (!s) return
  write(read().filter((x) => x.id !== id))
  forgetCard(srsId(s))
  notify()
}
