// Longer content blocks: grammar explanations, dialogues and key points.

import { frenchFromLine, hasFrench } from '../lib/text'
import { CopyButton } from './CopyButton'
import { PlayAllButton, SpeakButton } from './speech'
import { StudyItems } from './study'
import { SaveSentenceButton } from './SaveSentence'

/** Grammar body, one 🔊 per line that actually contains French. */
export function GrammarContent({ text }) {
  return (
    <div className="prose">
      {String(text)
        .split('\n')
        .map((line, i) => {
          if (line.trim() === '') return <div key={i} className="prose-gap" />
          const fr = frenchFromLine(line)
          const speakable = hasFrench(fr)
          return (
            <div key={i} className="prose-line">
              <span className="prose-text">{line}</span>
              {speakable && (
                <span className="prose-tools">
                  <SpeakButton text={fr} label="唸出這行的法文" />
                  <CopyButton text={fr} label={`複製「${fr}」`} />
                </span>
              )}
            </div>
          )
        })}
    </div>
  )
}

export function GrammarBody({ grammar }) {
  return (
    <div className="grammar-body">
      <GrammarContent text={grammar.content} />
      {grammar.examples?.length > 0 && (
        <div className="examples">
          <div className="examples-head">
            <h4 className="examples-title">🔊 例句練習</h4>
            <PlayAllButton lines={grammar.examples.map((ex) => ex.fr)} className="btn btn-sm" />
          </div>
          <StudyItems items={grammar.examples} numbered force="lines" />
        </div>
      )}
    </div>
  )
}

export function DialogueLines({ lines }) {
  return (
    <div className="dlg-lines">
      {lines.map((line, i) => (
        <div key={i} className="dlg-line">
          <span className="speaker">{line.speaker}</span>
          <div className="dlg-text">
            <div className="dlg-fr">
              <span>{line.french}</span>
              <SpeakButton text={line.french} />
              <CopyButton text={line.french} label={`複製「${line.french}」`} />
              <SaveSentenceButton fr={line.french} zh={line.translation} />
            </div>
            <div className="dlg-zh">{line.translation}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function KeyPoints({ title = '📌 重點教學', points }) {
  if (!points?.length) return null
  return (
    <div className="keypoints">
      <h3>{title}</h3>
      <ul>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  )
}
