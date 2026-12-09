import { useEffect, useState } from 'react'
import { speakFrench } from '../lib/speech'
import { getCardState, masteryOf } from '../lib/srs'
import { CopyButton } from './CopyButton'
import { RealVoiceButton } from './RealVoice'

export function GenderBadge({ gender, compact = false }) {
  if (gender !== 'm' && gender !== 'f') return null
  const isMasc = gender === 'm'
  return (
    <span className={isMasc ? 'gender masc' : 'gender fem'}>
      {compact ? (isMasc ? 'le' : 'la') : isMasc ? 'm · 陽性 (le)' : 'f · 陰性 (la)'}
    </span>
  )
}

// Article + gender info for a noun card. Returns null for non-nouns /
// genderless words. The definite article elides to l' before a vowel or h.
export function genderInfo(card) {
  if (card.gender !== 'm' && card.gender !== 'f') return null
  const isMasc = card.gender === 'm'
  const startsVowel = /^[aeiouhâàéèêîïôùûAEIOUH]/.test(card.french || '')
  const def = startsVowel ? "l'" : isMasc ? 'le' : 'la'
  return { isMasc, indef: isMasc ? 'un' : 'une', def, label: isMasc ? '陽性' : '陰性' }
}

function MasteryDot({ cardId }) {
  const m = masteryOf(getCardState(cardId))
  if (m.level === 0) return null
  return (
    <span className={`mastery mastery-${m.key}`} title={`熟練度：${m.label}`}>
      {m.label}
    </span>
  )
}

/**
 * A flip card. The flip surface is a single button (so keyboard users can flip
 * with Enter/Space) and every other control lives outside it — no nested
 * interactive elements.
 */
export function Flashcard({ card, onToggleUnfamiliar, onDelete, onSave, autoFlip = false }) {
  const [flipped, setFlipped] = useState(false)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    setFlipped(autoFlip)
  }, [card.id, autoFlip])

  if (editing) {
    return (
      <CardEditor
        card={card}
        onCancel={() => setEditing(false)}
        onSubmit={(patch) => {
          onSave(card.id, patch)
          setEditing(false)
        }}
      />
    )
  }

  const g = genderInfo(card)

  return (
    <article className={card.unfamiliar ? 'card marked' : 'card'}>
      <div className="card-top">
        <MasteryDot cardId={card.id} />
        {onToggleUnfamiliar && (
          <button
            type="button"
            className={card.unfamiliar ? 'star on' : 'star'}
            aria-pressed={Boolean(card.unfamiliar)}
            aria-label={card.unfamiliar ? '從單字庫移除' : '加入單字庫'}
            title={card.unfamiliar ? '從單字庫移除' : '標示為不熟，加入單字庫'}
            onClick={() => onToggleUnfamiliar(card.id)}
          >
            {card.unfamiliar ? '★' : '☆'}
          </button>
        )}
      </div>

      <button
        type="button"
        className={flipped ? 'card-flip flipped' : 'card-flip'}
        aria-pressed={flipped}
        aria-label={`${card.french}，點擊翻面看中文與例句`}
        onClick={() => setFlipped((f) => !f)}
      >
        <span className="card-face card-front">
          <span className="french">{card.french}</span>
          <span className="badges">
            {g && (
              <span className={g.isMasc ? 'art-badge masc' : 'art-badge fem'}>
                {g.indef} · {g.def}
              </span>
            )}
            {card.partOfSpeech && <span className="pos">{card.partOfSpeech}</span>}
            {card.tag && <span className="tagchip">{card.tag}</span>}
          </span>
          <span className="hint">點一下看翻譯</span>
        </span>

        <span className="card-face card-back">
          <span className="translation">{card.translation}</span>
          <GenderBadge gender={card.gender} />
          {card.example && (
            <span className="example-block">
              <span className="example">🇫🇷 {card.example}</span>
              {card.exampleTranslation && (
                <span className="example-zh">{card.exampleTranslation}</span>
              )}
            </span>
          )}
          <span className="hint">點一下看法文</span>
        </span>
      </button>

      <div className="card-actions">
        <button
          type="button"
          className="speak"
          onClick={() => speakFrench(card.french)}
          title="唸出單字"
        >
          🔊 單字
        </button>
        {card.example && (
          <button
            type="button"
            className="speak"
            onClick={() => speakFrench(card.example)}
            title="唸出例句"
          >
            🔊 例句
          </button>
        )}
        <RealVoiceButton text={card.french} label="🎬" className="speak icon-action" title={`聽法國人在影片裡怎麼說「${card.french}」`} />
        {/* one button — the action bar is too narrow on phones for two */}
        <CopyButton
          text={card.example ? `${card.french}\n${card.example}` : card.french}
          label={card.example ? '複製單字與例句' : `複製「${card.french}」`}
        />
        {card.custom && onSave && (
          <button type="button" className="icon-action" title="編輯" aria-label="編輯卡片" onClick={() => setEditing(true)}>
            ✏️
          </button>
        )}
        {card.custom && onDelete && (
          <button type="button" className="icon-action danger" title="刪除" aria-label="刪除卡片" onClick={() => onDelete(card.id)}>
            🗑
          </button>
        )}
      </div>
    </article>
  )
}

export function CardEditor({ card, onSubmit, onCancel }) {
  const [f, setF] = useState({
    french: card.french || '',
    translation: card.translation || '',
    gender: card.gender || '',
    example: card.example || '',
    exampleTranslation: card.exampleTranslation || '',
  })
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  return (
    <form
      className="card card-editing"
      onSubmit={(e) => {
        e.preventDefault()
        if (!f.french.trim() || !f.translation.trim()) return
        onSubmit({ ...f, gender: f.gender || null })
      }}
    >
      <input placeholder="法文單字 *" value={f.french} onChange={set('french')} aria-label="法文單字" />
      <input placeholder="中文翻譯 *" value={f.translation} onChange={set('translation')} aria-label="中文翻譯" />
      <select value={f.gender} onChange={set('gender')} aria-label="性別">
        <option value="">性別（名詞）</option>
        <option value="m">陽性 (le)</option>
        <option value="f">陰性 (la)</option>
      </select>
      <input placeholder="法文例句" value={f.example} onChange={set('example')} aria-label="法文例句" />
      <input
        placeholder="例句中文翻譯"
        value={f.exampleTranslation}
        onChange={set('exampleTranslation')}
        aria-label="例句中文翻譯"
      />
      <div className="editor-actions">
        <button type="submit" className="btn btn-primary">儲存</button>
        <button type="button" className="btn" onClick={onCancel}>取消</button>
      </div>
    </form>
  )
}
