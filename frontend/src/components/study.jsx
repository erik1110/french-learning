// Lists of French study material: term grids, one-sentence-per-row lines,
// vocabulary with gender badges and conjugation tables.

import { useMemo, useState } from 'react'
import { speakFrench } from '../lib/speech'
import { genderOf, hintsFor, isSentence } from '../lib/pronunciation'
import { frenchFromLine, hasFrench } from '../lib/text'
import { CopyButton } from './CopyButton'
import { genderInfo } from './Flashcard'
import { WordText } from './WordText'
import { SaveSentenceButton } from './SaveSentence'

// A term is a row with two controls (speak + copy), so the clickable area is a
// nested <button> rather than the row itself — no button-inside-button.
//
// Some rows are pure Chinese explanation (a rule, a mnemonic). Those get no 🔊
// at all, and rows that mix a Chinese label with French only ever speak the
// French part — the voice is a French one, so Chinese would come out garbled.
function Term({ fr, zh, title, badge }) {
  const speech = frenchFromLine(fr)
  const speakable = hasFrench(speech)

  const body = (
    <>
      <span className="term-fr">
        {speakable && (
          <span className="term-speaker" aria-hidden="true">🔊</span>
        )}
        {fr}
        {badge}
      </span>
      <span className="term-zh">{zh}</span>
    </>
  )

  if (!speakable) {
    return (
      <div className="term">
        <div className="term-main term-plain">{body}</div>
      </div>
    )
  }

  return (
    <div className="term">
      <button type="button" className="term-main" title={title ?? '點擊發音'} onClick={() => speakFrench(speech)}>
        {body}
      </button>
      <CopyButton text={speech} label={`複製「${speech}」`} className="term-copy" />
    </div>
  )
}

export function SpeakableItems({ items }) {
  return (
    <div className="term-grid">
      {items.map((it, i) => (
        <Term key={i} fr={it.fr} zh={it.zh} />
      ))}
    </div>
  )
}

/**
 * One line of study material, laid out full width so a whole sentence stays on
 * one row and stays readable.
 *
 * Everything extra — pronunciation hints, gender, copy — lives behind hover (or
 * a tap on touch screens) so the default view is just French + Chinese and a
 * beginner isn't drowning in badges.
 */
export function StudyLine({ fr, zh, n }) {
  const [open, setOpen] = useState(false)
  const speech = frenchFromLine(fr)
  const speakable = hasFrench(speech)
  const hints = useMemo(() => (speakable ? hintsFor(speech) : []), [speech, speakable])
  const gender = useMemo(() => (speakable ? genderOf(speech) : null), [speech, speakable])
  const hasExtra = hints.length > 0 || gender

  return (
    <li className={open ? 'sline open' : 'sline'} onMouseLeave={() => setOpen(false)}>
      <div className="sline-main">
        {n != null && <span className="sline-n">{n}</span>}

        {speakable ? (
          <button
            type="button"
            className="sline-play"
            title="點這裡唸出來"
            aria-label={`唸「${speech}」`}
            onClick={() => speakFrench(speech)}
          >
            🔊
          </button>
        ) : (
          <span className="sline-play ghost" aria-hidden="true">
            💡
          </span>
        )}

        <div className="sline-text">
          <p className="sline-fr">{speakable ? <WordText text={fr} /> : fr}</p>
          <p className="sline-zh">{zh}</p>
        </div>

        <div className="sline-tools">
          {gender && (
            <span className={`g-badge ${gender.key}`} title={gender.hint}>
              {gender.label}
            </span>
          )}
          {hasExtra && (
            <button
              type="button"
              className={open ? 'sline-more on' : 'sline-more'}
              aria-expanded={open}
              title="看發音提示"
              onClick={() => setOpen((o) => !o)}
            >
              ㄅ
            </button>
          )}
          {speakable && <CopyButton text={speech} label={`複製「${speech}」`} className="sline-copy" />}
          {speakable && <SaveSentenceButton fr={speech} zh={zh} />}
        </div>
      </div>

      {open && hasExtra && (
        <div className="sline-extra">
          {hints.length > 0 && (
            <ul className="zy-list">
              {hints.map((h, i) => (
                <li key={i}>
                  <button type="button" className="zy-word" onClick={() => speakFrench(h.word)}>
                    {h.word}
                  </button>
                  <span className="zy-say">{h.zy}</span>
                  {h.tip && <span className="zy-tip">{h.tip}</span>}
                </li>
              ))}
            </ul>
          )}
          {gender && <p className="g-note">{gender.label}：{gender.hint}</p>}
        </div>
      )}
    </li>
  )
}

/**
 * A block of study items.
 *
 * One line per item is the default — a sentence you can actually read beats a
 * cramped two-column card. The grid is reserved for what it's good at: a long
 * list of bare vocabulary you want to scan all at once.
 */
export function StudyItems({ items, numbered = false, force }) {
  const plainWords = items.filter((it) => !isSentence(it.fr)).length
  const isVocabList = items.length >= 6 && plainWords >= items.length * 0.8
  const mode = force ?? (isVocabList ? 'grid' : 'lines')

  if (mode === 'grid') {
    return (
      <div className="term-grid">
        {items.map((it, i) => (
          <Term key={i} fr={it.fr} zh={it.zh} />
        ))}
      </div>
    )
  }
  return (
    <ol className="sline-list">
      {items.map((it, i) => (
        <StudyLine key={i} fr={it.fr} zh={it.zh} n={numbered ? i + 1 : null} />
      ))}
    </ol>
  )
}

/** Same look, but nouns carry their article + gender badge. */
export function VocabItems({ cards }) {
  return (
    <div className="term-grid">
      {cards.map((c, i) => {
        const g = genderInfo(c)
        return (
          <Term
            key={i}
            fr={c.french}
            zh={c.translation}
            title={g ? `${g.indef} ${c.french}（${g.def} ${c.french}）· ${g.label}．點擊發音` : '點擊發音'}
            badge={
              g && (
                <span className={g.isMasc ? 'art-badge masc' : 'art-badge fem'}>
                  {g.indef} · {g.def}
                </span>
              )
            }
          />
        )
      })}
    </div>
  )
}

/** Conjugation table: every form speaks and copies. */
export function ConjGrid({ forms }) {
  return (
    <div className="conj-grid">
      {forms.map((form, i) => (
        <div key={i} className="conj-cell">
          <button type="button" className="conj-main" title="點擊發音" onClick={() => speakFrench(form)}>
            <span className="term-speaker" aria-hidden="true">🔊</span>
            {form}
          </button>
          <CopyButton text={form} label={`複製「${form}」`} className="term-copy" />
        </div>
      ))}
    </div>
  )
}
