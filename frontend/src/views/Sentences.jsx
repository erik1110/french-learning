// 我的句子: sentences starred (☆) anywhere on the site, with a practice mode
// that brings them back on the spaced-repetition schedule.

import { useEffect, useMemo, useState } from 'react'
import { navigate } from '../app/router'
import { EmptyState, PageHeader, ProgressBar, Segmented, WordText, useSpeaking } from '../components'
import { getSentences, removeSentence, srsId, subscribeSentences } from '../lib/sentences'
import { speakFrench, speakFrenchSequence, stopSpeaking } from '../lib/speech'
import { GRADES, buildQueue, countsFor, getCardState, gradeCard, masteryOf } from '../lib/srs'

const K_DIRECTION = 'fl_sent_direction'

const DIRECTIONS = [
  { key: 'zh2fr', label: '👀 看中文 → 說法文' },
  { key: 'listen', label: '🎧 聽法文 → 想意思' },
]

function useSentences() {
  const [list, setList] = useState(getSentences)
  useEffect(() => subscribeSentences(() => setList(getSentences())), [])
  return list
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* --------------------------------- practice -------------------------------- */

function Practice({ cards }) {
  const [direction, setDirection] = useState(() => localStorage.getItem(K_DIRECTION) || 'zh2fr')
  // 'due' follows the schedule; 'all' drills every saved sentence once, shuffled.
  const [mode, setMode] = useState('due')
  const [round, setRound] = useState(0)
  const [queue, setQueue] = useState([])
  const [started, setStarted] = useState(0)
  const [done, setDone] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards])
  const counts = countsFor(cards)

  useEffect(() => {
    const q = mode === 'all' ? shuffle(cards) : buildQueue(cards, 30).queue
    setQueue(q.map((c) => c.id))
    setStarted(q.length)
    setDone(0)
    setFlipped(false)
    // Rebuild only when a new round starts, not when a sentence is saved elsewhere.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, round])

  // a sentence removed while practising just drops out of the queue
  const card = byId.get(queue.find((id) => byId.has(id))) ?? null
  const say = () => card && speakFrench(card.fr, card.voice)

  // Listening mode starts each card by playing it.
  useEffect(() => {
    if (card && direction === 'listen' && !flipped) say()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.id, direction])

  function reveal() {
    setFlipped(true)
    if (direction === 'zh2fr') say()
  }

  function grade(key) {
    if (!card) return
    gradeCard(card.id, key)
    setDone((d) => d + 1)
    setQueue((q) => (key === 'again' ? [...q.slice(1), q[0]] : q.slice(1)))
    setFlipped(false)
  }

  function skip() {
    setQueue((q) => (q.length > 1 ? [...q.slice(1), q[0]] : q))
    setFlipped(false)
  }

  useEffect(() => {
    function onKey(e) {
      if (e.target.matches?.('input, textarea, select')) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (!flipped) reveal()
        return
      }
      if (e.key.toLowerCase() === 's') return say()
      if (e.key === 'ArrowRight') return skip()
      if (flipped && ['1', '2', '3'].includes(e.key)) grade(GRADES[Number(e.key) - 1].key)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const mastery = card ? masteryOf(getCardState(card.id)) : null

  return (
    <>
      <div className="filter-bar">
        <Segmented
          ariaLabel="練習方式"
          options={DIRECTIONS}
          value={direction}
          onChange={(d) => {
            setDirection(d)
            setFlipped(false)
            localStorage.setItem(K_DIRECTION, d)
          }}
        />
        <Segmented
          ariaLabel="練哪些句子"
          options={[
            { key: 'due', label: '📅 今天該練的', count: counts.due + Math.max(0, cards.length - counts.studied) },
            { key: 'all', label: '🔀 全部練一輪', count: cards.length },
          ]}
          value={mode}
          onChange={setMode}
        />
      </div>

      {started > 0 && (
        <ProgressBar value={started - queue.length} max={started} label="本回合進度" tone="success" />
      )}

      {!card ? (
        <div className="review-done">
          <span className="review-done-icon" aria-hidden="true">{done > 0 ? '🎉' : '✅'}</span>
          <h2>{done > 0 ? 'Bravo ！這一輪練完了' : '今天沒有該練的句子'}</h2>
          <p className="muted">
            {done > 0
              ? `這回合練了 ${done} 次。答對的句子會隔幾天再出現。`
              : '排程上的句子都練過了。想再多練，可以「全部練一輪」。'}
          </p>
          <div className="review-done-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setMode('all')
                setRound((r) => r + 1)
              }}
            >
              🔀 全部再練一輪
            </button>
          </div>
        </div>
      ) : (
        <div className="review-stage">
          <div className={flipped ? 'review-card flipped' : 'review-card'}>
            <div className="review-card-top">
              {mastery.level > 0 && <span className={`mastery mastery-${mastery.key}`}>{mastery.label}</span>}
              <span className="review-level">{card.fromLabel || '我的句子'}</span>
            </div>

            {direction === 'zh2fr' ? (
              <>
                <p className="sent-prompt">{card.zh || '（沒有中文翻譯）'}</p>
                {!flipped && <p className="sent-hint">先試著用法文說出來，再按「顯示答案」。</p>}
              </>
            ) : (
              <>
                <div className="sent-listen">
                  <button type="button" className="btn sent-play-big" onClick={say}>
                    🔊 再聽一次 <kbd>S</kbd>
                  </button>
                </div>
                {!flipped && <p className="sent-hint">聽聽看，想想是什麼意思，也可以跟著唸。</p>}
              </>
            )}

            {flipped ? (
              <div className="review-answer">
                <p className="sent-fr">
                  <WordText text={card.fr} />
                </p>
                {direction === 'listen' && <p className="review-translation">{card.zh}</p>}
                <div className="review-badges">
                  <button type="button" className="btn btn-ghost" onClick={say}>
                    🔊 發音<kbd>S</kbd>
                  </button>
                </div>
                <p className="sent-hint">跟著唸兩三次，再依熟悉程度選一個。</p>
              </div>
            ) : (
              <button type="button" className="btn btn-primary btn-block" onClick={reveal}>
                顯示答案 <kbd>空白鍵</kbd>
              </button>
            )}
          </div>

          {flipped && (
            <div className="grade-row">
              {GRADES.map((gr, i) => (
                <button key={gr.key} type="button" className={`grade grade-${gr.tone}`} onClick={() => grade(gr.key)}>
                  <span className="grade-label">{gr.label}</span>
                  <span className="grade-hint">{gr.hint}</span>
                  <kbd>{i + 1}</kbd>
                </button>
              ))}
            </div>
          )}

          <div className="review-foot">
            <button type="button" className="btn btn-ghost" onClick={skip}>
              稍後再看 <kbd>→</kbd>
            </button>
            <span className="muted">剩餘 {queue.length} 句</span>
          </div>
        </div>
      )}
    </>
  )
}

/* ----------------------------------- list ---------------------------------- */

function SentenceList({ cards }) {
  const { sequence } = useSpeaking()
  return (
    <>
      <div className="filter-bar">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            sequence ? stopSpeaking() : speakFrenchSequence(cards.map((c) => ({ text: c.fr, voice: c.voice })))
          }
        >
          {sequence ? '■ 停止播放' : `▶ 全部播放（${cards.length} 句）`}
        </button>
      </div>
      <ol className="sent-list">
        {cards.map((c) => {
          const m = masteryOf(getCardState(c.id))
          return (
            <li key={c.id} className="sent-row">
              <button type="button" className="sline-play" title="唸這句" onClick={() => speakFrench(c.fr, c.voice)}>
                🔊
              </button>
              <div className="sent-text">
                <p className="sline-fr">
                  <WordText text={c.fr} />
                </p>
                <p className="sline-zh">{c.zh}</p>
                <p className="sent-meta">
                  <span className={`mastery mastery-${m.key}`}>{m.label}</span>
                  {c.from && (
                    <button type="button" className="sent-from" onClick={() => navigate(c.from)}>
                      {c.fromLabel || '出處'} ›
                    </button>
                  )}
                </p>
              </div>
              <button
                type="button"
                className="sent-remove"
                title="從我的句子移除"
                aria-label={`移除「${c.fr}」`}
                onClick={() => removeSentence(c.sid)}
              >
                ✕
              </button>
            </li>
          )
        })}
      </ol>
    </>
  )
}

export default function SentencesView() {
  const saved = useSentences()
  const [tab, setTab] = useState('practice')
  // srs.js keys cards by `id`; keep the sentence's own id as `sid`.
  const cards = useMemo(() => saved.map((s) => ({ ...s, sid: s.id, id: srsId(s) })), [saved])

  return (
    <>
      <PageHeader
        icon="💭"
        title="我的句子"
        description="在課程、對話裡看到想記住的句子，按旁邊的 ☆ 存起來。這裡會照記憶排程讓你反覆練：看中文說法文，或聽法文想意思。"
      />

      {cards.length === 0 ? (
        <EmptyState
          icon="☆"
          title="還沒有存任何句子"
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/lessons')}>
              📅 去課程複習找句子
            </button>
          }
        >
          課程複習的對話、文法例句、發音練習，和情境對話的每一句旁邊都有 ☆，按一下就會存到這裡。
        </EmptyState>
      ) : (
        <>
          <Segmented
            ariaLabel="我的句子"
            options={[
              { key: 'practice', label: '🔁 練習' },
              { key: 'list', label: '📋 句子清單', count: cards.length },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className="sent-body">
            {tab === 'practice' ? <Practice cards={cards} /> : <SentenceList cards={cards} />}
          </div>
        </>
      )}
    </>
  )
}
