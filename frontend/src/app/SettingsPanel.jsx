// The ⚙️ popover: theme, daily goal and pronunciation (source, speed, voice).

import { useEffect, useState } from 'react'
import { getGoal, setGoal as persistGoal } from '../lib/srs'
import { THEMES, useTheme } from './theme'
import {
  getFrenchVoices,
  getRate,
  getSource,
  getVoiceURI,
  isSpeechSupported,
  setRate as persistRate,
  setSource as persistSource,
  setVoiceURI as persistVoiceURI,
  speakFrench,
} from '../lib/speech'

const LINKS = [
  { label: '🇹🇼 個人部落格', url: 'https://erik1110.com/' },
  { label: '🇯🇵 日語學習', url: 'https://erik1110.com/japanese-learning/' },
]

export default function SettingsPanel({ onClose }) {
  const [theme, setTheme] = useTheme()
  const [voices, setVoices] = useState([])
  const [voiceURI, setVoiceURIState] = useState(getVoiceURI())
  const [rate, setRateState] = useState(getRate())
  const [source, setSourceState] = useState(getSource())
  const [goal, setGoalState] = useState(getGoal())

  useEffect(() => {
    if (!isSpeechSupported()) return
    const load = () => setVoices(getFrenchVoices())
    load()
    const synth = window.speechSynthesis
    synth.addEventListener?.('voiceschanged', load)
    return () => synth.removeEventListener?.('voiceschanged', load)
  }, [])

  return (
    <div className="settings-panel" role="dialog" aria-label="設定">
      <div className="settings-row">
        <span className="settings-label">外觀</span>
        <div className="segmented compact">
          {THEMES.map((t) => (
            <button
              key={t.key}
              type="button"
              className={theme === t.key ? 'segment active' : 'segment'}
              aria-pressed={theme === t.key}
              onClick={() => setTheme(t.key)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-row">
        <span className="settings-label">每日目標</span>
        <div className="settings-goal">
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={goal}
            onChange={(e) => {
              const v = Number(e.target.value)
              setGoalState(v)
              persistGoal(v)
            }}
          />
          <span className="settings-value">{goal} 張／天</span>
        </div>
      </div>

      {isSpeechSupported() ? (
        <>
          <div className="settings-row">
            <span className="settings-label">語速</span>
            <div className="settings-goal">
              <input
                type="range"
                min="0.5"
                max="1.2"
                step="0.1"
                value={rate}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)
                  setRateState(v)
                  persistRate(v)
                }}
              />
              <span className="settings-value">{rate.toFixed(1)}×</span>
            </div>
          </div>

          <div className="settings-row">
            <span className="settings-label">發音</span>
            <div className="segmented compact">
              {[
                ['natural', '🎙️ 自然語音'],
                ['system', '🤖 系統語音'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={source === key ? 'segment active' : 'segment'}
                  aria-pressed={source === key}
                  onClick={() => {
                    setSourceState(key)
                    persistSource(key)
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {source === 'natural' && (
            <p className="muted">預先錄好的神經網路語音，接近真人；沒錄到的句子（例如自己新增的卡片）會自動改用系統語音。</p>
          )}

          <div className="settings-row">
            <span className="settings-label">{source === 'natural' ? '備用音色' : '音色'}</span>
            <select
              value={voiceURI}
              onChange={(e) => {
                setVoiceURIState(e.target.value)
                persistVoiceURI(e.target.value)
              }}
            >
              <option value="">自動（系統預設法語）</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}（{v.lang}）
                </option>
              ))}
            </select>
          </div>

          {voices.length === 0 && (
            <p className="muted">此瀏覽器沒有偵測到法語音色，將使用系統預設發音。</p>
          )}

          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => speakFrench('Bonjour ! Aujourd’hui, on apprend le français.')}
          >
            ▶ 試聽發音
          </button>
        </>
      ) : (
        <p className="warn">⚠️ 此瀏覽器不支援語音合成，發音功能無法使用。</p>
      )}

      <div className="settings-links">
        {LINKS.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" onClick={onClose}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  )
}
