// Picture cards for the early lessons (être, dates, countries, jobs, likes,
// time, weather, aller…).
//
// Unlike the grammar diagrams in lessonVisuals.jsx these are HTML layouts, so
// their text stays at normal reading size on a phone. The people are the Paris
// game's own cast (Avatar / Character), and objects are emoji, so nothing needs
// an image file. Registered in LESSON_VISUALS (lessonVisuals.jsx).

import Avatar, { Character } from './avatars'
import Scenery from './scenery'

/** Colour the changing ending of a word: stem + ending. */
function Ending({ stem, end, g }) {
  return (
    <>
      {stem}
      {end && <b className={`il-end ${g}`}>{end}</b>}
    </>
  )
}

/* -------------------------------- être -------------------------------- */

const ETRE = [
  { who: ['player'], fr: 'Je suis', zh: '我是' },
  { who: ['lea'], fr: 'Tu es', zh: '你是' },
  { who: ['marc'], fr: 'Il est', zh: '他是' },
  { who: ['julie'], fr: 'Elle est', zh: '她是' },
  { who: ['player', 'lea'], fr: 'On est', zh: '我們是（口語）' },
  { who: ['thomas', 'emma'], fr: 'Nous sommes', zh: '我們是' },
  { who: ['camille'], fr: 'Vous êtes', zh: '您是／你們是' },
  { who: ['karim', 'paul'], fr: 'Ils sont', zh: '他們是' },
  { who: ['sophie', 'ines'], fr: 'Elles sont', zh: '她們是' },
]

function EtrePeople() {
  return (
    <div className="il-grid il-grid-3">
      {ETRE.map((p) => (
        <div key={p.fr} className="il-card">
          <div className="il-faces">
            {p.who.map((id) => (
              <Avatar key={id} id={id} size={44} />
            ))}
          </div>
          <p className="il-fr">{p.fr}</p>
          <p className="il-zh">{p.zh}</p>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------ days / months ----------------------------- */

const DAYS = [
  { fr: 'lundi', icon: '🌙', zh: '星期一', tip: 'Lune 月' },
  { fr: 'mardi', icon: '🔥', zh: '星期二', tip: 'Mars 火星' },
  { fr: 'mercredi', icon: '💧', zh: '星期三', tip: 'Mercure 水星' },
  { fr: 'jeudi', icon: '🌳', zh: '星期四', tip: 'Jupiter 木星' },
  { fr: 'vendredi', icon: '🪙', zh: '星期五', tip: 'Vénus 金星' },
  { fr: 'samedi', icon: '🎉', zh: '星期六', tip: '週末', weekend: true },
  { fr: 'dimanche', icon: '☀️', zh: '星期日', tip: '週末', weekend: true },
]

function Semaine() {
  return (
    <div>
      <div className="il-week">
        {DAYS.map((d) => (
          <div key={d.fr} className={d.weekend ? 'il-day weekend' : 'il-day'}>
            <span className="il-icon">{d.icon}</span>
            <span className="il-fr">{d.fr}</span>
            <span className="il-zh">{d.zh}</span>
            <span className="il-tip">{d.tip}</span>
          </div>
        ))}
      </div>
      <div className="il-strip">
        {[
          ['avant-hier', '前天'],
          ['hier', '昨天'],
          ["aujourd'hui", '今天', true],
          ['demain', '明天'],
          ['après-demain', '後天'],
        ].map(([fr, zh, now]) => (
          <div key={fr} className={now ? 'il-step now' : 'il-step'}>
            <span className="il-fr">{fr}</span>
            <span className="il-zh">{zh}</span>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 星期一到星期五跟日文的「月火水木金」一樣，來自月亮和行星。星期都是陽性、小寫開頭。
      </p>
    </div>
  )
}

const SEASONS = [
  { fr: "l'hiver", prep: 'en hiver', icon: '❄️', zh: '冬天', cls: 'winter', months: ['décembre', 'janvier', 'février'] },
  { fr: 'le printemps', prep: 'au printemps', icon: '🌸', zh: '春天', cls: 'spring', months: ['mars', 'avril', 'mai'] },
  { fr: "l'été", prep: 'en été', icon: '☀️', zh: '夏天', cls: 'summer', months: ['juin', 'juillet', 'août'] },
  { fr: "l'automne", prep: 'en automne', icon: '🍂', zh: '秋天', cls: 'autumn', months: ['septembre', 'octobre', 'novembre'] },
]

function MoisSaisons() {
  return (
    <div>
      <div className="il-grid il-grid-4">
        {SEASONS.map((s) => (
          <div key={s.fr} className={`il-season ${s.cls}`}>
            <span className="il-icon big">{s.icon}</span>
            <p className="il-fr">{s.prep}</p>
            <p className="il-zh">{s.zh}</p>
            <ul className="il-months">
              {s.months.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 月份前面用 <b>en</b>：en janvier、en août。季節也是 en（en été、en hiver），只有 <b>au printemps</b> 例外。
      </p>
    </div>
  )
}

function DateOrder() {
  const zh = [
    ['2026 年', 'y'],
    ['9 月', 'm'],
    ['1 日', 'd'],
    ['星期二', 'w'],
  ]
  const fr = [
    ['le mardi', 'w'],
    ['1er', 'd'],
    ['septembre', 'm'],
    ['2026', 'y'],
  ]
  return (
    <div className="il-order">
      <div className="il-order-row">
        <span className="il-order-label">中文</span>
        {zh.map(([t, k]) => (
          <span key={t} className={`il-chip c-${k}`}>{t}</span>
        ))}
      </div>
      <div className="il-order-flip">⇅ 順序完全相反</div>
      <div className="il-order-row">
        <span className="il-order-label">法文</span>
        {fr.map(([t, k]) => (
          <span key={t} className={`il-chip c-${k}`}>{t}</span>
        ))}
      </div>
      <p className="il-note">
        💡 中文從大到小（年→月→日），法文從小到大（星期→日→月→年）。1 號說 <b>le premier</b>（1er），其他直接用數字：le 2, le 3…
      </p>
    </div>
  )
}

/* -------------------------------- countries ------------------------------- */

const PAYS = [
  {
    prep: 'en',
    rule: '陰性國家（多半 -e 結尾）、母音開頭',
    cls: 'fem',
    items: [
      ['🇫🇷', 'en France'],
      ['🇮🇹', 'en Italie'],
      ['🇨🇳', 'en Chine'],
      ['🇦🇴', 'en Angola'],
    ],
  },
  {
    prep: 'au',
    rule: '陽性國家（à + le）',
    cls: 'masc',
    items: [
      ['🇯🇵', 'au Japon'],
      ['🇨🇦', 'au Canada'],
      ['🇧🇷', 'au Brésil'],
      ['🇵🇹', 'au Portugal'],
    ],
  },
  {
    prep: 'aux',
    rule: '複數國家（à + les）',
    cls: 'plural',
    items: [
      ['🇺🇸', 'aux États-Unis'],
      ['🇳🇱', 'aux Pays-Bas'],
      ['🇵🇭', 'aux Philippines'],
    ],
  },
  {
    prep: 'à',
    rule: '城市、小島（不加冠詞）',
    cls: 'city',
    items: [
      ['🗼', 'à Paris'],
      ['🏙️', 'à Taipei'],
      ['🏝️', 'à Taïwan'],
    ],
  },
]

function PaysPrep() {
  return (
    <div className="il-grid il-grid-4">
      {PAYS.map((p) => (
        <div key={p.prep} className={`il-col il-c-${p.cls}`}>
          <p className="il-col-head">{p.prep}</p>
          <p className="il-zh">{p.rule}</p>
          <ul className="il-list">
            {p.items.map(([flag, t]) => (
              <li key={t}>
                <span className="il-icon">{flag}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/* -------------------------------- professions ----------------------------- */

const JOBS = [
  { m: 'marc', f: 'julie', icon: '☕', stem: 'serv', me: 'eur', fe: 'euse', rule: '-eur → -euse' },
  { m: 'thomas', f: 'chloe', icon: '🎤', stem: 'chant', me: 'eur', fe: 'euse', rule: '-eur → -euse' },
  { m: 'antoine', f: 'claire', icon: '🎬', stem: 'ac', me: 'teur', fe: 'trice', rule: '-teur → -trice' },
  { m: 'lucas', f: 'emma', icon: '🎻', stem: 'musici', me: 'en', fe: 'enne', rule: '-ien → -ienne' },
  { m: 'bernard', f: 'camille', icon: '🥖', stem: 'boulang', me: 'er', fe: 'ère', rule: '-er → -ère' },
  { m: 'paul', f: 'ines', icon: '📚', stem: 'étudiant', me: '', fe: 'e', rule: '+ e' },
  { m: 'julien', f: 'sophie', icon: '📰', stem: 'journaliste', me: '', fe: '', rule: '-e 男女同形' },
]

function ProfessionsPairs() {
  return (
    <div className="il-pairs">
      {JOBS.map((j) => (
        <div key={j.stem} className="il-pair">
          <span className="il-icon">{j.icon}</span>
          <span className="il-person">
            <Avatar id={j.m} size={36} />
            <span>
              un <Ending stem={j.stem} end={j.me} g="masc" />
            </span>
          </span>
          <span className="il-arrow">→</span>
          <span className="il-person">
            <Avatar id={j.f} size={36} />
            <span>
              une <Ending stem={j.stem} end={j.fe} g="fem" />
            </span>
          </span>
          <span className="il-rule">{j.rule}</span>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------ feelings / likes -------------------------- */

const FEELINGS = [
  ['😋', "J'ai faim.", '我餓了'],
  ['🥤', "J'ai soif.", '我渴了'],
  ['🥵', "J'ai chaud.", '我好熱'],
  ['🥶', "J'ai froid.", '我好冷'],
  ['😴', "J'ai sommeil.", '我想睡'],
  ['😱', "J'ai peur.", '我好怕'],
]

function AvoirFeelings() {
  return (
    <div>
      <div className="il-grid il-grid-3">
        {FEELINGS.map(([icon, fr, zh]) => (
          <div key={fr} className="il-card">
            <span className="il-icon big">{icon}</span>
            <p className="il-fr">{fr}</p>
            <p className="il-zh">{zh}</p>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 中文說「我<b>很</b>餓」（形容詞），法文說「我<b>有</b>飢餓」：<b>avoir</b> ＋ 名詞。✗ Je suis faim → ✓ J'ai faim.
      </p>
    </div>
  )
}

const LIKES = [
  ['😍', "J'adore.", '超愛'],
  ['😊', "J'aime beaucoup.", '很喜歡'],
  ['🙂', "J'aime.", '喜歡'],
  ['🙂', "J'aime bien.", '還滿喜歡'],
  ['😕', "Je n'aime pas trop.", '不太喜歡'],
  ['🙁', "Je n'aime pas.", '不喜歡'],
  ['😖', 'Je déteste.', '討厭'],
]

function AimerScale() {
  return (
    <div className="il-scale">
      {LIKES.map(([icon, fr, zh], i) => (
        <div key={fr} className="il-scale-step" style={{ '--i': i }}>
          <span className="il-icon big">{icon}</span>
          <span className="il-fr">{fr}</span>
          <span className="il-zh">{zh}</span>
        </div>
      ))}
    </div>
  )
}

const FAIRE_JOUER = [
  {
    head: 'faire de ＋ 活動',
    note: 'de + le = du・de + les = des',
    cls: 'ok',
    items: [
      ['🎾', 'Je fais du tennis.'],
      ['🎸', 'Je fais de la guitare.'],
      ['🐎', "Je fais de l'équitation."],
      ['🏋️', 'Je fais des exercices.'],
    ],
  },
  {
    head: 'jouer à ＋ 遊戲、球類',
    note: 'à + le = au・à + les = aux',
    cls: 'brand',
    items: [
      ['🎾', 'Je joue au tennis.'],
      ['🃏', 'Je joue aux cartes.'],
      ['🎮', 'Je joue à la Playstation.'],
      ['💻', "Je joue à l'ordinateur."],
    ],
  },
  {
    head: 'jouer de ＋ 樂器',
    note: '跟 faire de 一樣縮寫',
    cls: 'warn',
    items: [
      ['🎹', 'Je joue du piano.'],
      ['🎸', 'Je joue de la guitare.'],
      ['🪗', "Je joue de l'harmonica."],
      ['🥁', 'Je joue des percussions.'],
    ],
  },
]

function FaireJouer() {
  return (
    <div className="il-grid il-grid-3">
      {FAIRE_JOUER.map((c) => (
        <div key={c.head} className={`il-col il-c-${c.cls}`}>
          <p className="il-col-head">{c.head}</p>
          <p className="il-zh">{c.note}</p>
          <ul className="il-list">
            {c.items.map(([icon, t]) => (
              <li key={t}>
                <span className="il-icon">{icon}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------- restaurant ------------------------------- */

function RestaurantScene() {
  return (
    <div className="il-scene">
      <Scenery sceneId="restaurant-diner" className="il-scene-bg" />
      <div className="il-scene-cast">
        <Character id="marc" height={150} className="il-scene-char" />
        <Character id="julie" height={150} className="il-scene-char" />
      </div>
      <div className="il-bubble left">
        Bonsoir ! Vous avez réservé ?<small>晚安！您有訂位嗎？</small>
      </div>
      <div className="il-bubble right">
        Oui, une table pour deux, s'il vous plaît.<small>有，兩個人的位子，麻煩您。</small>
      </div>
    </div>
  )
}

/* --------------------------------- time ---------------------------------- */

function Horloge() {
  // 8 h 15: minute hand on 3, hour hand a quarter of the way from 8 to 9
  const CX = 210
  const CY = 165
  const R = 105
  const pt = (deg, rad) => {
    const r = (deg - 90) * (Math.PI / 180)
    return [CX + rad * Math.cos(r), CY + rad * Math.sin(r)]
  }
  const hand = (deg, len, cls, w) => {
    const [x, y] = pt(deg, len)
    return <line x1={CX} y1={CY} x2={x} y2={y} className={cls} strokeWidth={w} strokeLinecap="round" />
  }
  return (
    <svg viewBox="0 0 420 352" className="il-clock">
      <path d={`M${CX} ${CY}V${CY - R}A${R} ${R} 0 0 1 ${CX} ${CY + R}Z`} className="f-brand-soft" />
      <path d={`M${CX} ${CY}V${CY + R}A${R} ${R} 0 0 1 ${CX} ${CY - R}Z`} className="f-warn-soft" />
      <circle cx={CX} cy={CY} r={R} fill="none" className="s-ink" strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = pt(i * 30, R - 14)
        return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2} className="f-ink" />
      })}
      {hand(8 * 30 + 7.5, 52, 's-ink', 7)}
      {hand(90, 80, 's-brand', 4)}
      <circle cx={CX} cy={CY} r="6" className="f-ink" />
      <text x={CX + 50} y={CY - 40} textAnchor="middle" fontSize="14" fontWeight="800" className="t-brand">et</text>
      <text x={CX - 50} y={CY - 40} textAnchor="middle" fontSize="14" fontWeight="800" className="t-warn">moins</text>

      <text x={CX} y={CY - R - 26} textAnchor="middle" fontSize="15" fontWeight="800" className="t-ink">pile</text>
      <text x={CX} y={CY - R - 10} textAnchor="middle" fontSize="11" className="t-muted">整點 heure(s)</text>
      <text x={CX + R + 12} y={CY + 5} fontSize="15" fontWeight="800" className="t-brand">et quart</text>
      <text x={CX + R + 12} y={CY + 21} fontSize="11" className="t-muted">15 分</text>
      <text x={CX - R - 12} y={CY + 5} textAnchor="end" fontSize="15" fontWeight="800" className="t-warn">moins le quart</text>
      <text x={CX - R - 12} y={CY + 21} textAnchor="end" fontSize="11" className="t-muted">差 15 分</text>
      <text x={CX} y={CY + R + 22} textAnchor="middle" fontSize="15" fontWeight="800" className="t-brand">et demie</text>
      <text x={CX} y={CY + R + 37} textAnchor="middle" fontSize="11" className="t-muted">半</text>
      <text x={CX} y={342} textAnchor="middle" fontSize="15" className="t-ink">
        Il est huit heures <tspan className="t-brand" fontWeight="800">et quart</tspan>.（8:15）
      </text>
    </svg>
  )
}

const DAY_PARTS = [
  { icon: '🌅', fr: 'le matin', zh: '早上', hours: '6h–12h', cls: 'morning' },
  { icon: '☀️', fr: 'midi', zh: '中午', hours: '12h', cls: 'noon' },
  { icon: '🌤️', fr: "l'après-midi", zh: '下午', hours: '12h–18h', cls: 'afternoon' },
  { icon: '🌇', fr: 'le soir', zh: '晚上', hours: '18h–22h', cls: 'evening' },
  { icon: '🌙', fr: 'la nuit', zh: '夜裡', hours: '22h–6h', cls: 'night' },
]

function Journee() {
  return (
    <div>
      <div className="il-day-strip">
        {DAY_PARTS.map((p) => (
          <div key={p.fr} className={`il-part ${p.cls}`}>
            <span className="il-icon big">{p.icon}</span>
            <span className="il-fr">{p.fr}</span>
            <span className="il-zh">{p.zh}</span>
            <span className="il-tip">{p.hours}</span>
          </div>
        ))}
      </div>
      <div className="il-strip">
        <div className="il-step">
          <span className="il-fr">Bonjour !</span>
          <span className="il-zh">白天見面</span>
        </div>
        <div className="il-step">
          <span className="il-fr">Bonsoir !</span>
          <span className="il-zh">晚上見面</span>
        </div>
        <div className="il-step">
          <span className="il-fr">Bonne nuit !</span>
          <span className="il-zh">睡前說</span>
        </div>
      </div>
    </div>
  )
}

const METEO = [
  ['☀️', 'Il fait beau.', '天氣好'],
  ['🥵', 'Il fait chaud.', '很熱'],
  ['🥶', 'Il fait froid.', '很冷'],
  ['🌤️', 'Il fait doux.', '很溫和'],
  ['☁️', 'Il fait gris.', '陰陰的'],
  ['😓', 'Il fait lourd.', '悶熱'],
  ['⛈️', 'Il fait mauvais.', '天氣不好'],
  ['🌡️', 'Il fait 30 degrés.', '30 度'],
  ['🌧️', 'Il pleut.', '下雨'],
  ['🌨️', 'Il neige.', '下雪'],
]

function Meteo() {
  return (
    <div>
      <div className="il-grid il-grid-5">
        {METEO.map(([icon, fr, zh]) => (
          <div key={fr} className={fr.startsWith('Il fait') ? 'il-card' : 'il-card alt'}>
            <span className="il-icon big">{icon}</span>
            <p className="il-fr">{fr}</p>
            <p className="il-zh">{zh}</p>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 <b>Il fait ＋ 形容詞</b>（beau、chaud…）；下雨、下雪本身就是動詞：<b>Il pleut / Il neige</b>，不加 fait。il 都不是「他」。
      </p>
    </div>
  )
}

/* ---------------------------------- aller --------------------------------- */

const ALLER_A = [
  { f: 'à + le', r: 'au', icon: '🍽️', ex: 'au restaurant', cls: 'masc' },
  { f: 'à + la', r: 'à la', icon: '💊', ex: 'à la pharmacie', cls: 'fem' },
  { f: "à + l'", r: "à l'", icon: '🏨', ex: "à l'hôtel", cls: 'vowel' },
  { f: 'à + les', r: 'aux', icon: '🚻', ex: 'aux toilettes', cls: 'plural' },
  { f: '城市', r: 'à', icon: '🗼', ex: 'à Berlin', cls: 'city' },
  { f: '人', r: 'chez', icon: '🩺', ex: 'chez le médecin', cls: 'person' },
]

function AllerA() {
  return (
    <div className="il-grid il-grid-3">
      {ALLER_A.map((a) => (
        <div key={a.f} className={`il-col il-c-${a.cls}`}>
          <p className="il-formula">
            {a.f} = <b>{a.r}</b>
          </p>
          <p className="il-fr">
            <span className="il-icon">{a.icon}</span> Je vais {a.ex}.
          </p>
        </div>
      ))}
    </div>
  )
}

function Transport() {
  return (
    <div className="il-grid il-grid-2">
      <div className="il-col il-c-brand">
        <p className="il-col-head">en ＋ 交通工具</p>
        <p className="il-zh">坐「進去」的，有車廂</p>
        <ul className="il-list">
          {[
            ['🚗', 'en voiture'],
            ['🚌', 'en bus'],
            ['🚆', 'en train'],
            ['🚇', 'en métro'],
            ['✈️', 'en avion'],
          ].map(([i, t]) => (
            <li key={t}>
              <span className="il-icon">{i}</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="il-col il-c-warn">
        <p className="il-col-head">à ＋ 交通工具</p>
        <p className="il-zh">「跨上去」的，或用自己的腳</p>
        <ul className="il-list">
          {[
            ['🚲', 'à vélo'],
            ['🛵', 'à moto'],
            ['🐴', 'à cheval'],
            ['🚶', 'à pied'],
          ].map(([i, t]) => (
            <li key={t}>
              <span className="il-icon">{i}</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ------------------------------ c'est / il est ---------------------------- */

function CestIlEst() {
  const rows = [
    { who: <Avatar id="nadia" size={56} />, cest: "C'est Anna.", est: 'Elle est brune.' },
    { who: <span className="il-icon huge">📘</span>, cest: "C'est un livre.", est: 'Il est bleu.' },
    { who: <span className="il-icon huge">🌹</span>, cest: "C'est une rose.", est: 'Elle est belle.' },
  ]
  return (
    <div>
      <div className="il-cest-head">
        <span />
        <span className="il-tag il-c-brand">C'est ＋ 名詞：是誰／是什麼</span>
        <span className="il-tag il-c-ok">Il / Elle est ＋ 形容詞：怎麼樣</span>
      </div>
      {rows.map((r) => (
        <div key={r.cest} className="il-cest-row">
          <span className="il-cest-who">{r.who}</span>
          <span className="il-say il-c-brand">{r.cest}</span>
          <span className="il-say il-c-ok">{r.est}</span>
        </div>
      ))}
    </div>
  )
}

export const LESSON_ILLUSTRATIONS = {
  'etre-people': { title: '圖解：être 的九個人稱', render: EtrePeople },
  semaine: { title: '圖解：一週七天與前天、今天、後天', render: Semaine },
  'mois-saisons': { title: '圖解：十二個月與四季', render: MoisSaisons },
  'date-order': { title: '圖解：日期的順序跟中文相反', render: DateOrder },
  'pays-prep': { title: '圖解：國家和城市前面用 en / au / aux / à', render: PaysPrep },
  professions: { title: '圖解：職業的陽性 → 陰性', render: ProfessionsPairs },
  'avoir-feelings': { title: '圖解：avoir ＋ 感覺', render: AvoirFeelings },
  'aimer-scale': { title: '圖解：喜好程度，從最愛到最討厭', render: AimerScale },
  'faire-jouer': { title: '圖解：faire de / jouer à / jouer de', render: FaireJouer },
  restaurant: { title: '情境：走進法國餐廳', render: RestaurantScene },
  horloge: { title: '圖解：右半邊 et，左半邊 moins', render: Horloge },
  journee: { title: '圖解：一天的時段與打招呼', render: Journee },
  meteo: { title: '圖解：天氣怎麼說', render: Meteo },
  'aller-a': { title: '圖解：aller ＋ à 遇到冠詞要縮寫', render: AllerA },
  transport: { title: '圖解：en 坐進去，à 跨上去', render: Transport },
  'cest-ilest': { title: "圖解：C'est 還是 Il est？", render: CestIlEst },
}
