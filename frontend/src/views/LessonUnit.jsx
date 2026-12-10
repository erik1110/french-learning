// The "unit" parts of a lesson: opening dialogue (two voices), vocabulary and
// links to related units. Content lives in data/lessonUnits.json.

import unitsData from '../data/lessonUnits.json'
import { LESSONS, topicOfLesson } from '../lib/store'
import { speakFrench, speakFrenchSequence, stopSpeaking } from '../lib/speech'
import { RealVoiceButton, SaveSentenceButton, StudyItems, WordText, useSpeaking } from '../components'

const CAST = { f: 'Léa', m: 'Hugo' }

export function unitOf(id) {
  return unitsData[id] || null
}

export function UnitDialogue({ unit }) {
  const { sequence } = useSpeaking()
  const cast = { ...CAST, ...unit.cast }
  const lines = unit.dialogue.map((l) => ({ text: l.fr, voice: l.s }))
  return (
    <div className="unit-dialogue">
      <div className="block-head">
        <div>
          <h3 className="block-title">💬 情境對話</h3>
          <p className="block-hint">{unit.scene}</p>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => (sequence ? stopSpeaking() : speakFrenchSequence(lines))}
        >
          {sequence ? '■ 停止播放' : `▶ 播放整段（${lines.length} 句）`}
        </button>
      </div>
      <ol className="ud-lines">
        {unit.dialogue.map((l, i) => (
          <li key={i} className={`ud-line ud-${l.s}`}>
            <span className="ud-who" aria-hidden="true">
              <span className="ud-avatar">{l.s === 'f' ? '👩' : '👨'}</span>
              <span className="ud-name">{cast[l.s]}</span>
            </span>
            <div className="ud-bubble">
              <p className="ud-fr">
                <WordText text={l.fr} />
              </p>
              <p className="ud-zh">{l.zh}</p>
              <div className="ud-actions">
                <button
                  type="button"
                  className="speak-mini"
                  title="唸這句"
                  aria-label="唸這句"
                  onClick={() => speakFrench(l.fr, l.s)}
                >
                  🔊
                </button>
                <RealVoiceButton text={l.fr} className="speak-mini rv-mini" label="🎬" title="聽真人怎麼講" />
                <SaveSentenceButton fr={l.fr} zh={l.zh} voice={l.s} label="對話" />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="ud-tip">
        👩 女聲、👨 男聲都是預錄的自然語音。先整段聽一次，再一句一句跟著唸。點法文單字可以查意思。
      </p>
    </div>
  )
}

export function UnitVocab({ unit }) {
  return (
    <div className="unit-vocab">
      <div className="block-head">
        <div>
          <h3 className="block-title">📝 生字</h3>
          <p className="block-hint">對話裡出現、這個單元要記住的 {unit.vocab.length} 個字詞。</p>
        </div>
      </div>
      <StudyItems items={unit.vocab} force="lines" />
    </div>
  )
}

export function RelatedUnits({ unit, onPick }) {
  if (!unit?.related?.length) return null
  return (
    <div className="unit-related">
      <h3>🔗 相關單元複習</h3>
      <p className="muted">這些單元有重疊的內容，一起複習記得更牢。</p>
      <ul>
        {unit.related.map((r) => {
          const l = LESSONS.find((x) => x.id === r.id)
          if (!l) return null
          const where = topicOfLesson(r.id)
          return (
            <li key={r.id}>
              <button type="button" className="unit-related-link" onClick={() => onPick(r.id)}>
                <span className="unit-related-title">
                  {where ? `${where.topic.icon} ` : ''}
                  {l.title}
                </span>
                <span className="unit-related-why">{r.why}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** "第 2 章 · 單元 3" for a lesson id. */
export function unitLabel(id, topics) {
  const where = topicOfLesson(id)
  if (!where) return ''
  return `第 ${topics.indexOf(where.topic) + 1} 章 · 單元 ${where.index + 1}`
}
