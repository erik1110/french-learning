// 語言交換: sentences to bring to a language-exchange meetup. The easy-*
// groups are copied from 課程複習 (review: true); the rest are composed. No audio on
// purpose — the French partner reads them aloud. Each sentence can be ticked
// off once practised and carry a note (corrections, how they said it).

import { useEffect, useState } from 'react'
import { navigate } from '../app/router'
import { PageHeader, ProgressBar, SaveSentenceButton, Segmented } from '../components'
import GROUPS from '../data/exchange.json'
import LESSONS from '../data/lessons.json'

const K_STATE = 'fl_exchange'
const K_LANG = 'fl_exchange_lang'
// The partner is French and reads English, so each sentence carries both.
const LANGS = [
  { key: 'both', label: 'English + 中文' },
  { key: 'en', label: 'English' },
  { key: 'zh', label: '中文' },
]
const LESSON_TITLE = new Map(LESSONS.map((l) => [l.id, l.title.split(/\s*—\s*/)[0]]))
const ALL = GROUPS.flatMap((g) => g.items)
const isEasy = (g) => g.id.startsWith('easy-')
const LEVELS = [
  { key: 'all', label: '全部' },
  { key: 'easy', label: '🌱 簡單（課程原句）' },
  { key: 'more', label: '🚀 進階' },
]

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(K_STATE)) || { done: {}, notes: {} }
  } catch {
    return { done: {}, notes: {} }
  }
}

function ExchangeLine({ item, n, done, note, hideFr, lang, onToggle, onNote }) {
  const [editing, setEditing] = useState(false)
  const [peek, setPeek] = useState(false)
  const showFr = !hideFr || peek
  return (
    <li className={done ? 'xline done' : 'xline'}>
      <div className="xline-main">
        <span className="sline-n">{n}</span>
        <button
          type="button"
          className={done ? 'xline-check on' : 'xline-check'}
          aria-pressed={done}
          title={done ? '已練過（再按一次取消）' : '練過了就打勾'}
          onClick={onToggle}
        >
          {done ? '✓' : ''}
        </button>
        <div className="xline-text">
          {showFr ? (
            <p className="xline-fr">{item.fr}</p>
          ) : (
            <button type="button" className="xline-hidden" onClick={() => setPeek(true)}>
              先自己說說看，再點這裡看法文
            </button>
          )}
          {lang !== 'zh' && item.en && (
            <p className="xline-en" lang="en">
              {item.en}
            </p>
          )}
          {lang !== 'en' && <p className="xline-zh">{item.zh}</p>}
          {item.lesson && LESSON_TITLE.has(item.lesson) && (
            <button type="button" className="xline-lesson" onClick={() => navigate(`/lessons/${item.lesson}`)}>
              {item.review ? '📅 課程原句' : '📅 相關課程'} · {LESSON_TITLE.get(item.lesson)}
            </button>
          )}
          {note && !editing && <p className="xline-note">📝 {note}</p>}
          {editing && (
            <textarea
              className="xline-input"
              autoFocus
              rows={2}
              placeholder="他怎麼糾正、怎麼說比較自然…"
              defaultValue={note}
              onBlur={(e) => {
                onNote(e.target.value.trim())
                setEditing(false)
              }}
            />
          )}
        </div>
        <div className="xline-tools">
          <button
            type="button"
            className="sline-more"
            title="寫筆記"
            aria-label="寫筆記"
            onClick={() => setEditing(true)}
          >
            📝
          </button>
          <SaveSentenceButton fr={item.fr} zh={item.zh} label="語言交換" />
        </div>
      </div>
    </li>
  )
}

export default function ExchangeView() {
  const [state, setState] = useState(loadState)
  const [group, setGroup] = useState('all')
  const [level, setLevel] = useState('all')
  const [hideFr, setHideFr] = useState(false)
  const [lang, setLang] = useState(() => localStorage.getItem(K_LANG) || 'both')
  useEffect(() => localStorage.setItem(K_LANG, lang), [lang])

  useEffect(() => localStorage.setItem(K_STATE, JSON.stringify(state)), [state])

  const doneCount = ALL.filter((i) => state.done[i.fr]).length
  const inLevel = GROUPS.filter((g) => level === 'all' || (level === 'easy') === isEasy(g))
  const shown = group === 'all' ? inLevel : inLevel.filter((g) => g.id === group)
  let n = 0
  const offsets = new Map(GROUPS.map((g) => [g.id, (n += g.items.length) - g.items.length]))

  function toggle(fr) {
    setState((s) => ({ ...s, done: { ...s.done, [fr]: !s.done[fr] } }))
  }
  function setNote(fr, text) {
    setState((s) => ({ ...s, notes: { ...s.notes, [fr]: text } }))
  }
  function reset() {
    if (confirm('清除所有打勾？（筆記會保留）')) setState((s) => ({ ...s, done: {} }))
  }

  return (
    <>
      <PageHeader
        icon="🤝"
        title="語言交換"
        description={`${ALL.length} 句常用句子：🌱 簡單句直接取自課程複習的原句，🚀 進階句是用最近課程的文法組成的。這頁不放發音——請法國朋友念給你聽，跟著念、打勾，順便把他的糾正記在 📝。`}
        actions={
          <>
            <button type="button" className={hideFr ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost'} onClick={() => setHideFr((h) => !h)}>
              {hideFr ? '顯示法文' : '隱藏法文'}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={reset}>
              清除打勾
            </button>
          </>
        }
      >
        <div className="xprogress">
          <ProgressBar value={doneCount} max={ALL.length} tone="success" label="已練過的句子" />
          <span>
            已練 {doneCount} / {ALL.length}
          </span>
        </div>
      </PageHeader>

      <div className="xlevel">
        <Segmented ariaLabel="翻譯 / Translation" options={LANGS} value={lang} onChange={setLang} />
        <Segmented
          ariaLabel="難度"
          options={LEVELS}
          value={level}
          onChange={(k) => {
            setLevel(k)
            setGroup('all')
          }}
        />
      </div>

      <div className="chip-row">
        <button type="button" className={group === 'all' ? 'chip active' : 'chip'} onClick={() => setGroup('all')}>
          全部 <span className="chip-count">{inLevel.reduce((n, g) => n + g.items.length, 0)}</span>
        </button>
        {inLevel.map((g) => (
          <button
            key={g.id}
            type="button"
            className={group === g.id ? 'chip active' : 'chip'}
            onClick={() => setGroup(g.id)}
          >
            {g.title} <span className="chip-count">{g.items.length}</span>
          </button>
        ))}
      </div>

      {shown.map((g) => (
        <section key={g.id} className="xgroup">
          <h2 className="xgroup-title">{g.title}</h2>
          {g.tip && <p className="xgroup-tip">💡 {g.tip}</p>}
          <ol className="sline-list">
            {g.items.map((item, i) => (
              <ExchangeLine
                key={item.fr}
                item={item}
                n={offsets.get(g.id) + i + 1}
                done={Boolean(state.done[item.fr])}
                note={state.notes[item.fr] || ''}
                hideFr={hideFr}
                lang={lang}
                onToggle={() => toggle(item.fr)}
                onNote={(text) => setNote(item.fr, text)}
              />
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}
