// ☆ / ★ toggle that saves a French sentence to 我的句子 for practice.

import { useEffect, useState } from 'react'
import { ALL_NAV } from '../app/nav'
import { findSentence, subscribeSentences, toggleSentence } from '../lib/sentences'

/** Whether `fr` is saved, kept in sync across every button on the page. */
export function useSaved(fr) {
  const [saved, setSaved] = useState(() => Boolean(findSentence(fr)))
  useEffect(() => {
    setSaved(Boolean(findSentence(fr)))
    return subscribeSentences(() => setSaved(Boolean(findSentence(fr))))
  }, [fr])
  return saved
}

/** Where the sentence is being saved from: current route + a readable label. */
function currentSource(label) {
  const from = (typeof location !== 'undefined' && location.hash.replace(/^#/, '')) || ''
  const tab = from.split('/')[1]
  const page = ALL_NAV.find((n) => n.tab === tab)?.label ?? ''
  // The open lesson / dialogue title, shortened to its name ("LES POSSESSIFS").
  const title = document.querySelector('.panel-title')?.textContent?.split(/\s*—\s*/)[0]?.trim() ?? ''
  return { from, fromLabel: [page, title, label].filter(Boolean).join(' · ') }
}

export function SaveSentenceButton({ fr, zh, voice = 'f', label, className = 'save-sent' }) {
  const saved = useSaved(fr)
  const title = saved ? '已存到我的句子（再按一次移除）' : '存到我的句子，之後反覆練習'
  return (
    <button
      type="button"
      className={saved ? `${className} on` : className}
      title={title}
      aria-label={title}
      aria-pressed={saved}
      onClick={(e) => {
        e.stopPropagation()
        toggleSentence({ fr, zh, voice, ...currentSource(label) })
      }}
    >
      {saved ? '★' : '☆'}
    </button>
  )
}
