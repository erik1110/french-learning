// 語言交換 (Language Exchange): sentences to bring to a meetup with a French
// partner. The whole page is in English, with no Chinese, because the partner
// reads it too. The easy-* groups are copied from 課程複習 (review: true); the
// rest are composed. No audio on purpose — the partner reads them aloud. Each sentence can be ticked
// off once practised and carry a note (corrections, how they said it).

import { useEffect, useState } from 'react'
import { navigate } from '../app/router'
import { PageHeader, ProgressBar, SaveSentenceButton, Segmented } from '../components'
import GROUPS from '../data/exchange.json'
import LESSONS from '../data/lessons.json'

const K_STATE = 'fl_exchange'
const LESSON_IDS = new Set(LESSONS.map((l) => l.id))
const ALL = GROUPS.flatMap((g) => g.items)
const isEasy = (g) => g.id.startsWith('easy-')
const LEVELS = [
  { key: 'all', label: 'All' },
  { key: 'easy', label: '🌱 Easy (from my classes)' },
  { key: 'more', label: '🚀 More advanced' },
]

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(K_STATE)) || { done: {}, notes: {} }
  } catch {
    return { done: {}, notes: {} }
  }
}

function ExchangeLine({ item, n, done, note, hideFr, onToggle, onNote }) {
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
          title={done ? 'Practised (click again to undo)' : 'Tick when practised'}
          onClick={onToggle}
        >
          {done ? '✓' : ''}
        </button>
        <div className="xline-text">
          {showFr ? (
            <p className="xline-fr">{item.fr}</p>
          ) : (
            <button type="button" className="xline-hidden" onClick={() => setPeek(true)}>
              Try saying it first, then click to show the French
            </button>
          )}
          <p className="xline-en">{item.en}</p>
          {item.lesson && LESSON_IDS.has(item.lesson) && (
            <button type="button" className="xline-lesson" onClick={() => navigate(`/lessons/${item.lesson}`)}>
              {item.review ? '📅 Sentence from my class' : '📅 Related lesson'}
            </button>
          )}
          {note && !editing && <p className="xline-note">📝 {note}</p>}
          {editing && (
            <textarea
              className="xline-input"
              autoFocus
              rows={2}
              placeholder="Corrections, a more natural way to say it…"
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
            title="Add a note"
            aria-label="Add a note"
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
    if (confirm('Clear all ticks? (Notes are kept.)')) setState((s) => ({ ...s, done: {} }))
  }

  return (
    <>
      <PageHeader
        icon="🤝"
        title="Language Exchange"
        description={`${ALL.length} everyday sentences from my French classes. 🌱 Easy ones are taken word for word from my lessons; 🚀 more advanced ones use recent grammar. There is no audio on purpose: please read them aloud for me, and I'll repeat after you, tick them off and note your corrections in 📝.`}
        actions={
          <>
            <button type="button" className={hideFr ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost'} onClick={() => setHideFr((h) => !h)}>
              {hideFr ? 'Show French' : 'Hide French'}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={reset}>
              Clear ticks
            </button>
          </>
        }
      >
        <div className="xprogress">
          <ProgressBar value={doneCount} max={ALL.length} tone="success" label="Sentences practised" />
          <span>
            Practised {doneCount} / {ALL.length}
          </span>
        </div>
      </PageHeader>

      <div className="xlevel">
        <Segmented
          ariaLabel="Level"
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
          All <span className="chip-count">{inLevel.reduce((n, g) => n + g.items.length, 0)}</span>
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
