// 「聽真人怎麼說」: play real YouTube clips of native speakers saying a word or
// phrase, via the YouGlish embed widget (https://youglish.com). The widget
// jumps straight to the second someone says it, with captions underneath.
//
// The widget script is only loaded the first time someone opens the dialog.
// If it can't load (offline, blocked), the dialog still offers a plain link.

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { speakFrench, stopSpeaking } from '../lib/speech'
import REAL_WORLD from '../data/realWorld.json'
import { SaveSentenceButton } from './SaveSentence'

const SCRIPT_SRC = 'https://youglish.com/public/emb/widget.js'

export function youglishUrl(text) {
  return `https://youglish.com/pronounce/${encodeURIComponent(String(text).trim())}/french`
}

let scriptPromise = null
function loadWidgetApi() {
  if (window.YG?.Widget) return Promise.resolve(window.YG)
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise((resolve, reject) => {
    const prev = window.onYouglishAPIReady
    window.onYouglishAPIReady = () => {
      prev?.()
      resolve(window.YG)
    }
    const tag = document.createElement('script')
    tag.src = SCRIPT_SRC
    tag.async = true
    tag.onerror = () => {
      scriptPromise = null
      reject(new Error('YouGlish widget failed to load'))
    }
    document.head.appendChild(tag)
    setTimeout(() => reject(new Error('YouGlish widget timed out')), 15000)
  })
  return scriptPromise
}

let widgetSeq = 0

function RealVoiceDialog({ text, onClose }) {
  const [status, setStatus] = useState('loading') // loading | ready | empty | error
  const [total, setTotal] = useState(0)
  const [idx, setIdx] = useState(1)
  const hostId = useRef(`yg-widget-${++widgetSeq}`)
  const widget = useRef(null)

  useEffect(() => {
    let alive = true
    stopSpeaking()
    loadWidgetApi()
      .then((YG) => {
        if (!alive) return
        widget.current = new YG.Widget(hostId.current, {
          width: 640,
          components: 8 + 64, // caption + speed control
          autoStart: 1,
          events: {
            onFetchDone: (e) => {
              if (!alive) return
              setTotal(e.totalResult || 0)
              setStatus(e.totalResult ? 'ready' : 'empty')
            },
            onVideoChange: (e) => alive && setIdx(e.trackNumber || 1),
            onError: () => alive && setStatus('error'),
          },
        })
        widget.current.fetch(text, 'french')
      })
      .catch(() => alive && setStatus('error'))
    return () => {
      alive = false
      try {
        widget.current?.close?.()
      } catch {
        /* widget already gone */
      }
    }
  }, [text])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div className="rv-backdrop" onClick={onClose}>
      <div className="rv-dialog" role="dialog" aria-label={`真人怎麼說「${text}」`} onClick={(e) => e.stopPropagation()}>
        <div className="rv-head">
          <div>
            <div className="rv-title">🎬 真人怎麼說</div>
            <div className="rv-query">{text}</div>
          </div>
          <button type="button" className="rv-close" onClick={onClose} aria-label="關閉">
            ✕
          </button>
        </div>

        <div className="rv-body">
          {status === 'loading' && <p className="muted rv-msg">正在找法國人說這句的影片…</p>}
          {status === 'empty' && (
            <p className="muted rv-msg">找不到有人剛好說這句的影片。試試只查其中一兩個字，或直接到 YouGlish 搜尋。</p>
          )}
          {status === 'error' && (
            <p className="muted rv-msg">影片播放器載入失敗（可能是網路或擋廣告外掛）。可以直接到 YouGlish 開啟。</p>
          )}
          <div className={status === 'ready' ? 'rv-widget' : 'rv-widget rv-hidden'}>
            <div id={hostId.current} />
          </div>
        </div>

        <div className="rv-foot">
          {status === 'ready' && (
            <>
              <button type="button" className="btn" onClick={() => widget.current?.replay?.()}>
                ↺ 再聽一次
              </button>
              <button type="button" className="btn" onClick={() => widget.current?.next?.()}>
                下一段 ▶
              </button>
              <span className="muted rv-count">
                {idx} / {total}
              </span>
            </>
          )}
          <a className="rv-link" href={youglishUrl(text)} target="_blank" rel="noopener noreferrer">
            在 YouGlish 開啟 ↗
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** A button that opens real-speaker clips for `text`. */
export function RealVoiceButton({ text, label = '🎬 真人', className = 'speak', title }) {
  const [open, setOpen] = useState(false)
  if (!text) return null
  return (
    <>
      <button
        type="button"
        className={className}
        title={title ?? `聽法國人在真實影片裡怎麼說「${text}」`}
        onClick={(e) => {
          e.stopPropagation()
          setOpen(true)
        }}
      >
        {label}
      </button>
      {open && <RealVoiceDialog text={text} onClose={() => setOpen(false)} />}
    </>
  )
}

/* ----------------------- 本課在真實世界 (per lesson) ----------------------- */

const easyFrenchSearch = (q) => `https://www.youtube.com/@EasyFrench/search?query=${encodeURIComponent(q)}`
const youtubeSearch = (q) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${q} français sous-titres`)}`

/** Phrases from this lesson as real people say them, plus where to hear more. */
export function RealWorldBlock({ lessonId }) {
  const rw = REAL_WORLD[lessonId]
  if (!rw) return null
  return (
    <div className="realworld">
      <h3>🌍 本課在真實世界</h3>
      <p className="muted">
        這課學的句子，法國人平常真的會這樣說。點 🎬 會直接跳到 YouTube 影片裡有人說這句的那一秒，可以一段一段聽下去。
      </p>
      <ul className="rw-list">
        {rw.phrases.map((p) => (
          <li key={p.fr} className="rw-item">
            <button type="button" className="rw-fr" title="點一下唸出來" onClick={() => speakFrench(p.fr)}>
              🔊 {p.fr}
            </button>
            <span className="rw-zh">{p.zh}</span>
            <RealVoiceButton text={p.fr} label="🎬 真人" className="btn btn-sm rw-real" />
            <SaveSentenceButton fr={p.fr} zh={p.zh} label="本課在真實世界" />
          </li>
        ))}
      </ul>
      {rw.search && (
        <div className="rw-links">
          <a href={easyFrenchSearch(rw.search)} target="_blank" rel="noopener noreferrer">
            ▶ Easy French 街訪：「{rw.search}」
          </a>
          <a href={youtubeSearch(rw.search)} target="_blank" rel="noopener noreferrer">
            ▶ YouTube 有字幕的影片
          </a>
        </div>
      )}
    </div>
  )
}
