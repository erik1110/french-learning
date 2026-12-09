import { useEffect, useMemo, useRef, useState } from 'react'
import { speakFrench } from '../lib/speech'
import { zhuyinFor } from '../lib/pronunciation'
import { lookup } from '../lib/dictionary'
import { bankedWord, toggleWordInBank } from '../lib/store'
import { RealVoiceButton } from './RealVoice'

/**
 * A French sentence split into words, where every word the dictionary knows
 * becomes hoverable. Hovering (or tapping) pops a small card with the part of
 * speech, the Chinese meaning, 注音 when the word is hard to say, and a 🔊.
 *
 * The popup is positioned by the browser's own layout (absolute inside a
 * relative span) rather than measured coordinates — simpler, and it can't drift
 * out of sync while the page scrolls.
 */
function Word({ raw }) {
  // Two dismiss speeds, both automatic: a quick one for a card you merely
  // brushed past, and a slow one for a card you deliberately pinned — long
  // enough to read it, short enough that you never have to tidy up.
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  // Flip below the word when there isn't room above (first line of a section
  // would otherwise slide under the sticky top bar).
  const [below, setBelow] = useState(false)
  // Read the bank lazily — only when a card actually opens, so hovering doesn't
  // hit localStorage for every word on the page.
  const [starred, setStarred] = useState(null)
  const closeTimer = useRef(null)
  const ref = useRef(null)
  const entry = useMemo(() => lookup(raw), [raw])

  // A short grace period on the way out: crossing the gap between the word and
  // the card, or clipping a corner, shouldn't dismiss it.
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  // Escape always dismisses, so a pinned card can never get stuck.
  useEffect(() => {
    if (!pinned) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPinned(false)
        setHover(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pinned])

  function enter() {
    clearTimeout(closeTimer.current)
    const top = ref.current?.getBoundingClientRect().top ?? 999
    setBelow(top < 190)
    if (entry) setStarred(Boolean(bankedWord(entry.word)))
    setHover(true)
  }
  function leave() {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(
      () => {
        setHover(false)
        setPinned(false)
      },
      pinned ? 2000 : 220,
    )
  }

  if (!entry) return <span>{raw}</span>

  const open = hover || pinned
  const zy = zhuyinFor(entry.word)

  return (
    <span
      ref={ref}
      className={open ? 'w on' : 'w'}
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <button
        type="button"
        className={pinned ? 'w-hit pinned' : 'w-hit'}
        aria-expanded={open}
        title={pinned ? '點一下收起' : '點一下釘住'}
        onClick={(e) => {
          e.stopPropagation()
          setPinned((p) => !p)
        }}
      >
        {raw}
      </button>

      {open && (
        <span
          className={`w-pop${pinned ? ' pinned' : ''}${below ? ' below' : ''}`}
          role="tooltip"
          onMouseEnter={enter}
          onMouseLeave={leave}
        >
          <span className="w-pop-head">
            <b className="w-pop-word">{entry.word}</b>
            {zy && <span className="w-pop-zy">{zy[0]}</span>}
            <button
              type="button"
              className="w-pop-play"
              title={`唸「${entry.word}」`}
              onClick={(e) => {
                e.stopPropagation()
                speakFrench(entry.word)
              }}
            >
              🔊
            </button>
            <RealVoiceButton text={entry.word} label="🎬" className="w-pop-play rv-pop" />
            <button
              type="button"
              className={starred ? 'w-pop-star on' : 'w-pop-star'}
              title={starred ? '已在單字庫，點一下移除' : '加入我的單字庫'}
              aria-pressed={Boolean(starred)}
              onClick={(e) => {
                e.stopPropagation()
                setStarred(toggleWordInBank(entry.word, entry.pos))
              }}
            >
              {starred ? '★' : '☆'}
            </button>
            {pinned && (
              <button
                type="button"
                className="w-pop-close"
                title="立刻關閉"
                onClick={(e) => {
                  e.stopPropagation()
                  setPinned(false)
                  setHover(false)
                }}
              >
                ✕
              </button>
            )}
          </span>
          <span className="w-pop-pos">{entry.pos}</span>
          {zy?.[1] && <span className="w-pop-tip">發音：{zy[1]}</span>}
          {entry.note && <span className="w-pop-note">{entry.note}</span>}
          <span className="w-pop-hint">
            {starred
              ? '★ 已加入單字庫，可以在「我的單字庫」和每日複習裡練'
              : pinned
                ? '已釘住 · 滑鼠離開 2 秒後自動關閉'
                : '點單字可以釘住 · 按 ☆ 加入單字庫'}
          </span>
        </span>
      )}
    </span>
  )
}

/** Render French text with every known word hoverable. */
export function WordText({ text }) {
  // Keep the separators so punctuation and spacing survive the round trip.
  const parts = useMemo(() => String(text).split(/([^\p{L}'’-]+)/u), [text])
  return (
    <>
      {parts.map((p, i) =>
        /[\p{L}]/u.test(p) ? <Word key={i} raw={p} /> : <span key={i}>{p}</span>,
      )}
    </>
  )
}
