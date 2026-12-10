// Collect every French phrase the site can speak, so gen_audio.py can record
// each one once with a natural neural voice.
//
//   node scripts/collect-speech.mjs   → scripts/speech-texts.json  { key: text | {text, voice:'m'} }
//
// Loads the app's own modules through Vite (JSON + JSX imports just work), and
// runs each phrase through the exact same transforms the UI uses before it
// calls speakFrench(): frenchFromLine() → cleanForSpeech() → audioKey().
// Anything missed here still plays — it just falls back to the browser voice.

import { createServer } from 'vite'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')

const vite = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})

try {
  const load = (p) => vite.ssrLoadModule(p)
  const store = await load('/src/lib/store.js')
  const text = await load('/src/lib/text.js')
  const speech = await load('/src/lib/speech.js')
  const { audioKey } = await load('/src/lib/audioKey.js')
  const { ZHUYIN } = await load('/src/lib/pronunciation.js')
  const { GLOSS } = await load('/src/lib/dictionary.js')
  const json = async (name) => (await load(`/src/data/${name}.json`)).default

  const raw = new Set()
  const add = (t) => {
    if (typeof t === 'string' && t.trim()) raw.add(t)
  }
  const addLine = (t) => {
    if (typeof t !== 'string') return
    const fr = text.frenchFromLine(t)
    if (text.hasFrench(fr)) add(fr)
  }

  // Every string under one of these keys, anywhere in a data file.
  const FRENCH_KEYS = new Set(['french', 'example', 'fr', 'a', 'b', 'inf', 'options'])
  const CJK = /[㐀-鿿豈-﫿぀-ヿ]/
  function walk(o, key) {
    if (Array.isArray(o)) return o.forEach((v) => walk(v, key))
    if (o && typeof o === 'object') return Object.entries(o).forEach(([k, v]) => walk(v, k))
    if (typeof o !== 'string') return
    if (FRENCH_KEYS.has(key)) {
      if (!CJK.test(o)) add(o) // spoken as-is by most views
      addLine(o) // …or with Chinese stripped (Term / SpeakableItems)
    } else if (key === 'zh' && !CJK.test(o)) {
      addLine(o)
    }
  }
  for (const name of ['a1', 'a2', 'b1', 'course', 'dialogues', 'game', 'grammar', 'lessons', 'speaking', 'units', 'verbs', 'realWorld', 'lessonUnits']) {
    walk(await json(name), null)
  }

  // Generated content.
  for (const u of store.UNITS) for (const it of u.items) addLine(it.fr)
  for (const v of store.VERBS) {
    add(v.inf)
    const t = store.conjugate(v)
    for (const forms of Object.values(t)) if (Array.isArray(forms)) forms.forEach(add)
  }
  for (const g of store.GRAMMAR) for (const line of String(g.content ?? '').split('\n')) addLine(line)
  for (const w of Object.keys(ZHUYIN)) add(w)
  for (const w of Object.keys(GLOSS)) add(w)

  const out = {}
  for (const t of raw) {
    const cleaned = speech.cleanForSpeech(t)
    if (!text.hasFrench(cleaned)) continue
    out[audioKey(cleaned)] = cleaned
  }
  // Male dialogue lines get their own clip in the male voice.
  for (const u of Object.values(await json('lessonUnits'))) {
    for (const line of u.dialogue) {
      if (line.s !== 'm') continue
      const cleaned = speech.cleanForSpeech(line.fr)
      if (text.hasFrench(cleaned)) out[audioKey(cleaned, 'm')] = { text: cleaned, voice: 'm' }
    }
  }
  const file = path.join(here, 'speech-texts.json')
  writeFileSync(file, JSON.stringify(out, null, 0))
  console.log(`${Object.keys(out).length} phrases → ${path.relative(root, file)}`)
} finally {
  await vite.close()
}
