// Pronounce French text.
//
// Two sources:
//   natural — clips pre-recorded with a neural voice (public/audio, made by
//             scripts/gen_audio.py). Used whenever a clip exists for the text.
//   system  — the browser's built-in SpeechSynthesis voice. Always the
//             fallback for phrases that have no clip (e.g. custom cards).
//
// Playback rate (speed), source and voice (音色) are user-configurable and
// persisted in localStorage so the choice survives reloads.

import { audioKey, audioPath } from './audioKey.js'

const K_RATE = 'fl_speech_rate'
const K_VOICE = 'fl_speech_voice' // stores voiceURI
const K_SOURCE = 'fl_speech_source' // 'natural' | 'system'

const DEFAULT_RATE = 0.8 // slower by default, easier for learners

let cachedFrenchVoices = []

/** All available French voices (fr-*), with fr-FR listed first. */
export function getFrenchVoices() {
  const voices = window.speechSynthesis?.getVoices() ?? []
  const french = voices.filter((v) => v.lang?.toLowerCase().startsWith('fr'))
  return french.sort((a, b) => {
    const af = a.lang === 'fr-FR' ? 0 : 1
    const bf = b.lang === 'fr-FR' ? 0 : 1
    return af - bf || a.name.localeCompare(b.name)
  })
}

function read(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v == null ? fallback : v
  } catch {
    return fallback
  }
}
function write(key, val) {
  try {
    localStorage.setItem(key, String(val))
  } catch {
    /* storage unavailable — ignore */
  }
}

export function getRate() {
  const r = parseFloat(read(K_RATE, ''))
  return Number.isFinite(r) ? r : DEFAULT_RATE
}

export function setRate(rate) {
  write(K_RATE, rate)
}

/** voiceURI of the currently selected voice (or '' for auto). */
export function getVoiceURI() {
  return read(K_VOICE, '') ?? ''
}

export function setVoiceURI(uri) {
  write(K_VOICE, uri ?? '')
}

/** Resolve the voice to use: the user's choice, else the best French voice. */
function resolveVoice() {
  const voices = cachedFrenchVoices.length ? cachedFrenchVoices : getFrenchVoices()
  const uri = getVoiceURI()
  if (uri) {
    const chosen = voices.find((v) => v.voiceURI === uri)
    if (chosen) return chosen
  }
  return voices[0] || null
}

/** 'natural' (pre-recorded neural voice, default) or 'system' (browser voice). */
export function getSource() {
  return read(K_SOURCE, 'natural') === 'system' ? 'system' : 'natural'
}

export function setSource(source) {
  write(K_SOURCE, source === 'system' ? 'system' : 'natural')
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function canPlayAudio() {
  return typeof window !== 'undefined' && typeof Audio !== 'undefined'
}

// --- playback state, so the UI can show "playing" and offer a stop button ---
const listeners = new Set()
let queued = 0
let sequence = false // true while a whole block (dialogue / unit) is playing

function snapshot() {
  return { speaking: queued > 0, remaining: queued, sequence: sequence && queued > 0 }
}

function notify() {
  const state = snapshot()
  for (const fn of listeners) fn(state)
}

/** Subscribe to playback changes; returns an unsubscribe function. */
export function subscribeSpeaking(fn) {
  listeners.add(fn)
  fn(snapshot())
  return () => listeners.delete(fn)
}

export function isSpeaking() {
  return queued > 0
}

/**
 * Turn notation symbols into pauses so the voice doesn't read them aloud
 * ("lire → lu" should sound like "lire … lu", not "lire flèche lu").
 * Arrows and formula signs get a full stop (a clear gap); list separators
 * get a comma (a short gap); marks like ★ ✓ ✗ are dropped.
 */
export function cleanForSpeech(text) {
  return String(text)
    .replace(/[★☆✓✔✗✘❌✅⚠️]/g, ' ')
    // emoji and flags would be read out by name ("car", "France flag")
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, ' ')
    .replace(/\s*[→←↔⇒⇐⇔➜➔⟶⟵⇄⇆＝=＋+≈]\s*/g, ' \u0001 ') // \u0001 = long pause
    .replace(/\s*[／/|·・]\s*/g, ' \u0002 ') // \u0002 = short pause
    // A pause right after "..." or "." is already there; otherwise insert one.
    .replace(/([.!?…])\s*[\u0001\u0002]/g, '$1')
    .replace(/\s*\u0001(\s*[\u0001\u0002])*/g, '. ')
    .replace(/\s*\u0002(\s*\u0002)*/g, ', ')
    .replace(/^[\s.,]+/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildUtterance(text, onDone, speaker = 'f') {
  const voice = resolveVoice()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = voice?.lang || 'fr-FR'
  if (voice) utterance.voice = voice
  utterance.rate = getRate()
  // Most systems have one French voice; a lower pitch keeps male lines distinct.
  if (speaker === 'm') utterance.pitch = 0.7
  utterance.onend = onDone
  utterance.onerror = onDone
  return utterance
}

// --- pre-recorded clips ---
const BASE = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './'
const missing = new Set() // keys whose clip failed to load: go straight to the system voice
let audio = null
let run = 0 // bumped on every new request; stale callbacks compare against it

/**
 * Clips were recorded at a natural pace, and the slider's default (0.8) was
 * tuned for the robotic system voice — so 0.8 means "as recorded" here.
 */
function clipRate() {
  return Math.min(2, Math.max(0.5, getRate() / DEFAULT_RATE))
}

function speakWithSystem(text, onDone, speaker) {
  if (!isSpeechSupported()) return onDone()
  window.speechSynthesis.speak(buildUtterance(text, onDone, speaker))
}

/** A line is a string (default voice) or { text, voice: 'f' | 'm' }. */
function unpack(line) {
  return typeof line === 'string' ? { raw: line, speaker: 'f' } : { raw: line?.text, speaker: line?.voice || 'f' }
}

/** Say one line, then call onDone exactly once (unless a newer request took over). */
function playLine(line, token, onDone) {
  const { raw, speaker } = unpack(line)
  const text = cleanForSpeech(raw ?? '')
  let finished = false
  const done = () => {
    if (finished || token !== run) return
    finished = true
    onDone()
  }
  if (!text) return done()

  const key = audioKey(text, speaker)
  if (getSource() !== 'natural' || !canPlayAudio() || missing.has(key)) {
    return speakWithSystem(text, done, speaker)
  }

  if (!audio) audio = new Audio()
  const el = audio
  let fellBack = false
  const fallback = () => {
    if (fellBack || token !== run) return
    fellBack = true
    missing.add(key)
    speakWithSystem(text, done, speaker)
  }
  el.onended = done
  el.onerror = fallback
  el.src = `${BASE}${audioPath(key)}`
  el.preservesPitch = true
  el.playbackRate = clipRate()
  el.defaultPlaybackRate = clipRate()
  el.play().catch((e) => {
    // AbortError = interrupted by a newer request; anything else → system voice
    if (e?.name !== 'AbortError') fallback()
  })
}

function halt() {
  run++
  if (audio) {
    audio.onended = null
    audio.onerror = null
    audio.pause()
  }
  if (isSpeechSupported()) window.speechSynthesis.cancel()
}

function finishOne() {
  queued = Math.max(0, queued - 1)
  if (queued === 0) sequence = false
  notify()
}

/**
 * Speak a single French string, cancelling anything already playing.
 * voice: 'f' (default) or 'm' for the male dialogue voice.
 */
export function speakFrench(text, voice = 'f') {
  if (!text || (!isSpeechSupported() && !canPlayAudio())) return
  halt()
  const token = run
  queued = 1
  sequence = false
  notify()
  playLine({ text, voice }, token, finishOne)
}

/**
 * Speak several French lines back-to-back (used to play a whole dialogue).
 * Each item is a string or { text, voice }.
 */
export function speakFrenchSequence(texts) {
  if (!isSpeechSupported() && !canPlayAudio()) return
  halt()
  const token = run
  const lines = texts.filter((t) => (typeof t === 'string' ? t : t?.text))
  queued = lines.length
  sequence = true
  notify()
  const next = (i) => {
    if (i >= lines.length || token !== run) return
    playLine(lines[i], token, () => {
      finishOne()
      next(i + 1)
    })
  }
  next(0)
}

/** Stop any ongoing speech. */
export function stopSpeaking() {
  halt()
  queued = 0
  sequence = false
  notify()
}

// Voices load asynchronously in some browsers; cache them when available.
if (isSpeechSupported()) {
  cachedFrenchVoices = getFrenchVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    cachedFrenchVoices = getFrenchVoices()
  }
}
