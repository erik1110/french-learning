// Playback controls: the shared speaking state and the 🔊 / ▶ buttons.

import { useEffect, useState } from 'react'
import { speakFrench, speakFrenchSequence, stopSpeaking, subscribeSpeaking } from '../lib/speech'
import { frenchFromLine, hasFrench } from '../lib/text'

/** `{ speaking, remaining, sequence }` for the current playback. */
export function useSpeaking() {
  const [state, setState] = useState({ speaking: false, remaining: 0, sequence: false })
  useEffect(() => subscribeSpeaking(setState), [])
  return state
}

/** Small round 🔊 button used inline next to a line of French. */
export function SpeakButton({ text, label = '唸這句', className = '' }) {
  return (
    <button
      type="button"
      className={`speak-mini ${className}`}
      title={label}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation()
        speakFrench(text)
      }}
    >
      🔊
    </button>
  )
}

/** "Play everything in this block" button, with a stop state while running. */
export function PlayAllButton({ lines, className = 'btn btn-primary' }) {
  // Only a running *sequence* turns this into a stop button — a single 🔊 tap
  // elsewhere on the page shouldn't relabel every play-all button.
  const { sequence } = useSpeaking()
  // Keep the French only — a Chinese label on a line would come out garbled in
  // a French voice, and explanation-only lines shouldn't be read at all.
  const list = (lines || []).filter(Boolean).map(frenchFromLine).filter(hasFrench)
  if (list.length === 0) return null
  return (
    <button
      type="button"
      className={className}
      onClick={() => (sequence ? stopSpeaking() : speakFrenchSequence(list))}
    >
      {sequence ? '■ 停止播放' : `▶ 全部播放（${list.length}）`}
    </button>
  )
}
