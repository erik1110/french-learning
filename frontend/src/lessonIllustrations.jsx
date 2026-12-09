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

/* ------------------------------ vocab picture grids ----------------------- */

function vocabGrid(items, note) {
  function VocabGrid() {
    return (
      <div>
        <div className="il-grid il-grid-3">
          {items.map(([icon, fr, zh]) => (
            <div key={fr} className="il-card">
              <span className="il-icon big">{icon}</span>
              <p className="il-fr">{fr}</p>
              <p className="il-zh">{zh}</p>
            </div>
          ))}
        </div>
        {note && <p className="il-note">{note}</p>}
      </div>
    )
  }
  return VocabGrid
}

const VocabBoissons = vocabGrid([
  ['☕', 'le café', '咖啡'],
  ['🍵', 'le thé', '茶'],
  ['🧃', 'les jus de fruits', '果汁'],
  ['💧', "l'eau", '水'],
  ['🥤', 'le Coca', '可樂'],
  ['🍫', 'le chocolat chaud', '熱巧克力'],
])
const VocabNourriture = vocabGrid([
  ['🍜', 'les nouilles', '麵'],
  ['🍕', 'la pizza', '披薩'],
  ['🍰', 'les gâteaux', '蛋糕'],
  ['🍎', 'les fruits', '水果'],
  ['🐟', 'le poisson', '魚'],
  ['🥩', 'la viande', '肉'],
])
const VocabLoisirs = vocabGrid([
  ['🥾', 'la randonnée', '健行'],
  ['🎬', 'le cinéma', '電影'],
  ['✈️', 'les voyages', '旅行'],
  ['🏅', 'le sport', '運動'],
  ['🎤', 'le KTV', '唱 KTV'],
  ['🛍️', 'le shopping', '逛街'],
])
const VocabSport = vocabGrid([
  ['🏊', 'la natation', '游泳'],
  ['⚾', 'le base-ball', '棒球'],
  ['⚽', 'le football', '足球'],
  ['🧘', 'le yoga', '瑜伽'],
  ['💃', 'la danse', '跳舞'],
  ['🏃', 'le jogging', '慢跑'],
])
const VocabMusique = vocabGrid([
  ['🎷', 'le jazz', '爵士'],
  ['🎻', 'le classique', '古典'],
  ['🎭', "l'opéra", '歌劇'],
  ['🎵', 'la pop', '流行'],
  ['🎸', 'le rock', '搖滾'],
  ['🎧', 'le hip-hop', '嘻哈'],
])
const VocabAnimaux = vocabGrid(
  [
    ['🐱', 'les chats', '貓'],
    ['🐶', 'les chiens', '狗'],
    ['🪳', 'les cafards', '蟑螂'],
    ['🐍', 'les serpents', '蛇'],
    ['🕷️', 'les araignées', '蜘蛛'],
    ['🐰', 'les lapins', '兔子'],
  ],
  '💡 講「喜歡一類東西」用定冠詞：J\'aime les chats.（我喜歡貓）——不是 des chats。',
)

const VocabContenants = vocabGrid(
  [
    ['💧', "une bouteille d'eau", '一瓶水'],
    ['🍷', 'un verre de vin', '一杯酒'],
    ['☕', 'une tasse de café', '一杯咖啡'],
    ['🥤', 'une canette de Coca', '一罐可樂'],
    ['🐟', 'une boîte de thon', '一罐鮪魚'],
    ['📦', 'un paquet de café', '一包咖啡'],
    ['🫙', 'un pot de moutarde', '一罐芥末醬'],
    ['🧈', 'une plaquette de beurre', '一塊奶油'],
    ['🍓', 'une barquette de fraises', '一盒草莓'],
    ['🍫', 'une tablette de chocolat', '一片巧克力'],
    ['🥚', "une douzaine d'œufs", '一打蛋'],
    ['🍞', 'une tranche de pain', '一片麵包'],
  ],
  '💡 容器、量詞後面一律接 de（母音前 d\'），不管原本是 du、de la 還是 des。',
)

/* ------------------------------ daily routine ----------------------------- */

const ROUTINE = [
  ['⏰', '6h30', 'Je me réveille.', '我醒來'],
  ['🛏️', '7h', 'Je me lève.', '我起床'],
  ['🚿', '7h10', 'Je prends une douche.', '我洗澡'],
  ['🪥', '7h20', 'Je me brosse les dents.', '我刷牙'],
  ['💇', '7h25', 'Je me coiffe.', '我梳頭'],
  ['👔', '7h30', "Je m'habille.", '我穿衣服'],
  ['🛌', '23h', 'Je me couche.', '我上床'],
  ['😴', '23h30', "Je m'endors.", '我睡著'],
]

function Routine() {
  return (
    <div>
      <ol className="il-routine">
        {ROUTINE.map(([icon, h, fr, zh]) => (
          <li key={fr} className="il-routine-step">
            <span className="il-routine-time">{h}</span>
            <span className="il-icon big">{icon}</span>
            <span className="il-fr">{fr}</span>
            <span className="il-zh">{zh}</span>
          </li>
        ))}
      </ol>
      <p className="il-note">
        💡 反身代名詞跟著主詞變：je <b>me</b>、tu <b>te</b>、il <b>se</b>、nous <b>nous</b>、vous <b>vous</b>、ils <b>se</b>；母音前縮寫成 m'、t'、s'。
      </p>
    </div>
  )
}

function ReflexifReciproque() {
  return (
    <div className="il-grid il-grid-2">
      <div className="il-col il-c-brand il-center">
        <p className="il-col-head">反身：對自己</p>
        <div className="il-mirror">
          <Avatar id="emma" size={56} />
          <span className="il-loop">↻</span>
          <span className="il-icon huge">🪞</span>
        </div>
        <p className="il-fr">Elle se regarde.</p>
        <p className="il-zh">她看著自己</p>
      </div>
      <div className="il-col il-c-ok il-center">
        <p className="il-col-head">相互：對彼此</p>
        <div className="il-mirror">
          <Avatar id="thomas" size={56} />
          <span className="il-loop">⇄</span>
          <Avatar id="julie" size={56} />
        </div>
        <p className="il-fr">Ils se regardent.</p>
        <p className="il-zh">他們互相看著對方</p>
      </div>
    </div>
  )
}

/* -------------------------------- quantities ------------------------------ */

function QuantitesRule() {
  const from = [
    ['du', 'du sucre'],
    ['de la', 'de la farine'],
    ["de l'", "de l'eau"],
    ['des', 'des pommes'],
  ]
  const to = [
    ['⚖️', 'un kilo de sucre', '計量單位'],
    ['📈', 'beaucoup de farine', '程度副詞'],
    ['🚫', "pas d'eau", '量是零'],
    ['🧺', 'un kilo de pommes', '計量單位'],
  ]
  return (
    <div>
      <div className="il-flow">
        <div className="il-col il-c-warn">
          <p className="il-col-head">不確定的量</p>
          <ul className="il-list">
            {from.map(([a, ex]) => (
              <li key={a}>
                <b className="il-art">{a}</b>
                {ex}
              </li>
            ))}
          </ul>
        </div>
        <div className="il-flow-arrow">
          <span>有「量」</span>
          <b>→ de</b>
        </div>
        <div className="il-col il-c-brand">
          <p className="il-col-head">說出量來</p>
          <ul className="il-list">
            {to.map(([icon, ex, why]) => (
              <li key={ex}>
                <span className="il-icon">{icon}</span>
                {ex}
                <span className="il-zh">　{why}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="il-note">💡 只要說出量（單位、多少、零），冠詞一律變成 de；母音前縮寫成 d'。例外：être 後面不變（Ce n'est pas du sucre）。</p>
    </div>
  )
}

/* ------------------------------ past participles -------------------------- */

function Groupes() {
  const g = [
    { n: '①', head: '-er', pp: '-é', ex: 'parler → parlé', note: '最多、最規則（aller 除外）', cls: 'il-c-ok' },
    { n: '②', head: '-ir（nous -issons）', pp: '-i', ex: 'finir → fini', note: 'nous finissons', cls: 'il-c-brand' },
    { n: '③', head: '其他', pp: '不規則', ex: 'prendre → pris', note: 'venir → venu・faire → fait', cls: 'il-c-warn' },
  ]
  return (
    <div className="il-grid il-grid-3">
      {g.map((x) => (
        <div key={x.n} className={`il-col ${x.cls} il-center`}>
          <p className="il-big-num">{x.n}</p>
          <p className="il-col-head">{x.head}</p>
          <p className="il-formula">
            過去分詞 <b>{x.pp}</b>
          </p>
          <p className="il-fr">{x.ex}</p>
          <p className="il-zh">{x.note}</p>
        </div>
      ))}
    </div>
  )
}

function PpEndings() {
  const buckets = [
    { end: '-u', cls: 'il-c-brand', words: ['lu', 'vu', 'bu', 'pu', 'su', 'dû', 'cru', 'voulu', 'attendu', 'reçu', 'connu', 'venu', 'vécu'] },
    { end: '-i / -is / -it', cls: 'il-c-ok', words: ['fini', 'choisi', 'pris', 'appris', 'compris', 'mis', 'dit', 'écrit', 'conduit'] },
    { end: '其他', cls: 'il-c-warn', words: ['fait', 'été', 'eu', 'ouvert', 'offert', 'découvert', 'peint', 'craint'] },
  ]
  return (
    <div className="il-grid il-grid-3">
      {buckets.map((b) => (
        <div key={b.end} className={`il-col ${b.cls}`}>
          <p className="il-col-head">{b.end}</p>
          <div className="il-bag">
            {b.words.map((w) => (
              <span key={w} className="il-chip il-chip-sm">{w}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function PcSteps() {
  const steps = [
    { n: '1', q: '移動動詞或反身動詞？', yes: 'être', no: 'avoir', ex: 'Je suis allé / J\'ai mangé' },
    { n: '2', q: '助動詞跟主詞變位', yes: 'je suis・tu es…', no: "j'ai・tu as…", ex: 'Elles sont… / Tu as…' },
    { n: '3', q: '用 être？過去分詞要配合', yes: '+e / +s / +es', no: 'avoir 不變', ex: 'Elles sont arrivées.' },
  ]
  return (
    <div className="il-steps">
      {steps.map((s, i) => (
        <div key={s.n} className="il-step-card">
          <span className="il-step-num">{s.n}</span>
          <div className="il-step-body">
            <p className="il-step-q">{s.q}</p>
            <p className="il-step-ans">
              <span className="il-tag il-c-brand">是 → {s.yes}</span>
              <span className="il-tag il-c-warn">否 → {s.no}</span>
            </p>
            <p className="il-fr">{s.ex}</p>
          </div>
          {i < steps.length - 1 && <span className="il-step-arrow">↓</span>}
        </div>
      ))}
    </div>
  )
}

/* -------------------------- plaire / aller–venir -------------------------- */

function Plaire() {
  return (
    <div className="il-plaire">
      <div className="il-plaire-row">
        <span className="il-order-label">中文</span>
        <span className="il-who">
          <Avatar id="player" size={40} />
          <b>我</b>
        </span>
        <span className="il-arrow-big">→ 喜歡 →</span>
        <span className="il-who">
          <span className="il-icon huge">📕</span>
          <b>這本書</b>
        </span>
      </div>
      <div className="il-plaire-row">
        <span className="il-order-label">法文</span>
        <span className="il-who">
          <span className="il-icon huge">📕</span>
          <b className="il-fr">Ce livre</b>
        </span>
        <span className="il-arrow-big">→ me plaît →</span>
        <span className="il-who">
          <Avatar id="player" size={40} />
          <b>（給）我</b>
        </span>
      </div>
      <p className="il-fr il-center-text">Ce livre me plaît. ＝ J'aime ce livre.</p>
      <p className="il-note">💡 plaire 的主詞是「被喜歡的東西」，動詞跟著它變：Ces livres me <b>plaisent</b>。</p>
    </div>
  )
}

function AllerVenir() {
  return (
    <div className="il-av">
      <div className="il-av-row">
        <span className="il-who">
          <Avatar id="player" size={48} />
          <b>我（說話者）</b>
        </span>
        <span className="il-av-arrow il-c-ok">
          <span className="il-fr">Je viens chez toi.</span>
          <span className="il-av-line">⟶</span>
          <span className="il-zh">往「你」那邊 → venir</span>
        </span>
        <span className="il-who">
          <Avatar id="lea" size={48} />
          <b>你（聽話者）</b>
        </span>
      </div>
      <div className="il-av-row">
        <span className="il-who">
          <Avatar id="player" size={48} />
          <b>我</b>
        </span>
        <span className="il-av-arrow il-c-warn">
          <span className="il-fr">Je vais à Paris.</span>
          <span className="il-av-line">⟶</span>
          <span className="il-zh">往別的地方 → aller</span>
        </span>
        <span className="il-who">
          <span className="il-icon huge">🗼</span>
          <b>巴黎</b>
        </span>
      </div>
      <p className="il-note">💡 中文往對方那邊說「去」，法文要用 venir：我明天<b>去</b>你家 → Je <b>viens</b> chez toi demain.</p>
    </div>
  )
}

/* ------------------------------ date + time ------------------------------- */

function OnEstIlEst() {
  return (
    <div className="il-grid il-grid-2">
      <div className="il-col il-c-brand il-center">
        <span className="il-icon huge">📅</span>
        <p className="il-col-head">日期 → On est / Nous sommes</p>
        <p className="il-fr">On est le mardi 1er septembre.</p>
        <p className="il-zh">今天是 9 月 1 日星期二</p>
      </div>
      <div className="il-col il-c-warn il-center">
        <span className="il-icon huge">🕖</span>
        <p className="il-col-head">時間 → Il est</p>
        <p className="il-fr">Il est dix-neuf heures vingt.</p>
        <p className="il-zh">現在 19:20</p>
      </div>
    </div>
  )
}

/* ---------------------------- asking the way ------------------------------ */

function CheminScene() {
  return (
    <div>
      <div className="il-scene">
        <Scenery sceneId="taxi" className="il-scene-bg" />
        <div className="il-scene-cast">
          <Character id="player" height={150} className="il-scene-char" />
          <Character id="lea" height={150} className="il-scene-char" />
        </div>
        <div className="il-bubble left">
          Pardon, pour aller à la gare ?<small>不好意思，車站怎麼走？</small>
        </div>
        <div className="il-bubble right">
          Tu vas tout droit, et tu tournes à droite !<small>你直走，然後右轉！</small>
        </div>
      </div>
      <p className="il-note">
        💡 對陌生人要用 vous：<b>Vous allez</b> tout droit et <b>vous tournez</b> à droite.
      </p>
    </div>
  )
}

const ACTIONS = [
  ['⬅️', 'Il prend à gauche.', '他左轉'],
  ['⬆️', 'Il continue tout droit.', '他繼續直走'],
  ['🪜', 'Il monte les escaliers.', '他上樓梯'],
  ['🌉', 'Il traverse le pont.', '他過橋'],
  ['🚪', "Il entre dans l'immeuble.", '他走進大樓'],
  ['🚦', 'Il traverse au feu rouge.', '他在紅綠燈處過馬路'],
  ['➡️', 'Il tourne à droite.', '他右轉'],
  ['🏞️', 'Il longe la rivière.', '他沿著河走'],
]

function CheminActions() {
  return (
    <div>
      <div className="il-grid il-grid-4">
        {ACTIONS.map(([icon, fr, zh]) => (
          <div key={fr} className="il-card">
            <span className="il-icon big">{icon}</span>
            <p className="il-fr">{fr}</p>
            <p className="il-zh">{zh}</p>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 老師圈起來的介係詞：entrer <b>dans</b>（走進裡面）、traverser <b>au</b> feu（à + le，在紅綠燈那裡）。
      </p>
    </div>
  )
}

const FEUX = [
  { c: 'red', name: 'le feu rouge', icon: '✋', fr: "Au feu rouge, on s'arrête.", zh: '紅燈：停下來' },
  { c: 'orange', name: 'le feu orange', icon: '🐢', fr: 'Au feu orange, on ralentit.', zh: '黃燈（法國說「橘燈」）：減速' },
  { c: 'green', name: 'le feu vert', icon: '🚶', fr: 'Au feu vert, on passe.', zh: '綠燈：可以走' },
]

function Feux() {
  return (
    <div>
      <div className="il-feux">
        {FEUX.map((f) => (
          <div key={f.c} className="il-feu-row">
            <span className="il-lamp-cell">
              <span className={`il-lamp ${f.c}`} />
            </span>
            <span className="il-feu-text">
              <span className="il-fr il-feu-name">{f.name}</span>
              <span className="il-feu-say">
                <span className="il-icon" aria-hidden="true">{f.icon}</span>
                <span className="il-fr">{f.fr}</span>
              </span>
              <span className="il-zh">{f.zh}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 feu 是陽性：au feu <b>vert</b>（不是 verte）。複數 des feu<b>x</b>；orange 當顏色不加 s：les feux orange。
      </p>
    </div>
  )
}

const VocabChemin = vocabGrid(
  [
    ['⛔', 'un sens interdit', '禁止進入'],
    ['🚶', 'un trottoir', '人行道'],
    ['🚸', 'un passage piéton', '斑馬線'],
    ['🚏', 'un arrêt de bus', '公車站'],
    ['🛣️', 'une autoroute', '高速公路'],
    ['🚓', 'un commissariat', '警察局'],
    ['🌳', 'un jardin public', '公園'],
    ['🔄', 'faire le tour du parc', '繞公園一圈'],
    ['🚗', 'un embouteillage', '塞車'],
  ],
  '💡 拼字小心：jardin public（陽性，不是 publique）、arrêt（兩個 r）、embouteillage（em 開頭）。',
)

/* ------------------------------- ordinals --------------------------------- */

// [base, stem, highlighted part, rest]
const ORD_RULES = [
  {
    head: '＋ ième',
    zh: '直接加在後面',
    c: 'brand',
    ex: [
      ['deux', 'deux', 'ième', ''],
      ['trois', 'trois', 'ième', ''],
      ['six', 'six', 'ième', ''],
      ['vingt', 'vingt', 'ième', ''],
    ],
  },
  {
    head: '去 e ＋ ième',
    zh: '字尾的 e 先拿掉',
    c: 'ok',
    ex: [
      ['quatre', 'quatr', 'ième', ''],
      ['onze', 'onz', 'ième', ''],
      ['trente', 'trent', 'ième', ''],
      ['mille', 'mill', 'ième', ''],
    ],
  },
  {
    head: '★ 拼字例外',
    zh: 'cinq 加 u；neuf 的 f 變 v',
    c: 'warn',
    ex: [
      ['cinq', 'cinq', 'u', 'ième'],
      ['neuf', 'neu', 'v', 'ième'],
    ],
  },
  {
    head: '★ 第一名不規則',
    zh: '唯一分陰陽性的',
    c: 'fem',
    ex: [
      ['un', '', 'premier', ' ♂'],
      ['une', '', 'première', ' ♀'],
    ],
  },
]

function OrdinauxRegle() {
  return (
    <div>
      <div className="il-grid il-grid-2">
        {ORD_RULES.map((r) => (
          <div key={r.head} className={`il-col il-c-${r.c}`}>
            <p className="il-col-head">{r.head}</p>
            <p className="il-zh">{r.zh}</p>
            <ul className="il-list">
              {r.ex.map(([base, stem, hl, rest]) => (
                <li key={base}>
                  <span className="il-ord-base">{base}</span>
                  <span className="il-ord-arrow" aria-hidden="true">→</span>
                  <span>
                    {stem}
                    <b className="il-end hl">{hl}</b>
                    {rest}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 老師的藍色箭頭：-ième 就是英文的 <b>-th</b>。fourth＝quatrième、fifth＝cinquième、ninth＝neuvième（英文的 nine 變 ninth 也會掉字母）。
      </p>
    </div>
  )
}

const ETAGES = [
  ['au cinquième étage', '6 樓', 'emma'],
  ['au quatrième étage', '5 樓', 'karim'],
  ['au troisième étage', '4 樓', 'sophie'],
  ['au deuxième étage', '3 樓', 'thomas'],
  ['au premier étage', '2 樓', 'lea'],
  ['au rez-de-chaussée', '1 樓', 'bernard'],
]

function Immeuble() {
  return (
    <div>
      <div className="il-building">
        <div className="il-roof" aria-hidden="true" />
        {ETAGES.map(([fr, tw, who], i) => (
          <div key={fr} className={i === ETAGES.length - 1 ? 'il-floor ground' : 'il-floor'}>
            <span className="il-floor-win" aria-hidden="true">
              <Avatar id={who} size={34} />
            </span>
            <span className="il-fr">J'habite {fr}.</span>
            <span className="il-floor-tw">台灣 {tw}</span>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 法國從地面層 <b>rez-de-chaussée</b>（電梯上寫 RDC 或 0）開始算，往上一層才是 premier étage，所以法國的樓層數字都比台灣少 1。
      </p>
    </div>
  )
}

const VocabAines = vocabGrid(
  [
    ['🥚', "une douzaine d'œufs", '一打蛋（剛好 12 個）'],
    ['👥', 'une dizaine de personnes', '大約十個人'],
    ['🎂', "une vingtaine d'années", '二十歲左右'],
    ['📆', 'une quinzaine de jours', '大約兩個星期'],
    ['💶', "une centaine d'euros", '大約一百歐元'],
    ['📸', 'des centaines de touristes', '好幾百個遊客'],
  ],
  '💡 -aine 全部是陰性（une），後面接名詞用 de / d\'，跟量詞的規則一樣。',
)

const FRACTIONS = [
  ['1/2', 'un demi', 50, '口語的「一半」：la moitié'],
  ['1/3', 'un tiers', 33.34, '特別的字'],
  ['1/4', 'un quart', 25, '報時的 et quart'],
  ['1/5', 'un cinquième', 20, '從這裡起＝序數'],
]

function Fractions() {
  return (
    <div>
      <div className="il-grid il-grid-4">
        {FRACTIONS.map(([n, fr, p, zh]) => (
          <div key={n} className="il-card">
            <span className="il-pie" style={{ '--p': `${p}%` }} aria-hidden="true" />
            <p className="il-frac">{n}</p>
            <p className="il-fr">{fr}</p>
            <p className="il-zh">{zh}</p>
          </div>
        ))}
      </div>
      <div className="il-grid il-grid-2 il-gap-top">
        {[
          ['10 %', 'dix pour cent', 10],
          ['50 %', 'cinquante pour cent', 50],
        ].map(([n, fr, p]) => (
          <div key={n} className="il-card">
            <p className="il-frac">{n}</p>
            <span className="il-bar" style={{ '--p': `${p}%` }} aria-hidden="true" />
            <p className="il-fr">{fr}</p>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 分子大於 1，分母加 s：trois quart<b>s</b>（3/4）、deux cinquième<b>s</b>（2/5）。
      </p>
    </div>
  )
}

/* ------------------------------ possessives ------------------------------- */

const MIEN = [
  { icon: '👜', a: "C'est mon sac.", b: "C'est le mien.", zh: 'sac 陽性單數', cls: 'masc' },
  { icon: '⌚', a: "C'est ma montre.", b: "C'est la mienne.", zh: 'montre 陰性單數', cls: 'fem' },
  { icon: '📚', a: 'Ce sont mes livres.', b: 'Ce sont les miens.', zh: 'livres 複數', cls: 'plural' },
]

function PossessifsMien() {
  return (
    <div>
      <div className="il-grid il-grid-3">
        {MIEN.map((m) => (
          <div key={m.a} className={`il-col il-c-${m.cls} il-center`}>
            <span className="il-icon huge">{m.icon}</span>
            <p className="il-fr">{m.a}</p>
            <span className="il-ord-arrow" aria-hidden="true">⬇</span>
            <p className="il-fr il-poss-b">{m.b}</p>
            <p className="il-zh">{m.zh}</p>
          </div>
        ))}
      </div>
      <p className="il-note">💡 mon / ma / mes 後面一定接名詞；le mien 本身就代替了「所有格＋名詞」，前面要有 le / la / les。</p>
    </div>
  )
}

function PossessifsSonSa() {
  const things = [
    ['👨', 'son père'],
    ['👩', 'sa mère'],
    ['👨‍👩‍👧', 'ses parents'],
  ]
  return (
    <div>
      <div className="il-grid il-grid-2">
        {[
          ['paul', 'Paul 的（男生）', 'masc'],
          ['julie', 'Julie 的（女生）', 'fem'],
        ].map(([id, label, cls]) => (
          <div key={id} className={`il-col il-c-${cls} il-center`}>
            <Avatar id={id} size={52} />
            <p className="il-col-head il-small-head">{label}</p>
            <ul className="il-list">
              {things.map(([i, t]) => (
                <li key={t}>
                  <span className="il-icon">{i}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="il-note">
        💡 兩邊一模一樣！son / sa / ses 看的是後面的東西（père 陽性、mère 陰性），不管主人是男是女。英文要分 his / her，法文不用。
      </p>
    </div>
  )
}

export const LESSON_ILLUSTRATIONS = {
  'chemin-scene': { title: '情境：在街上問路', render: CheminScene },
  'chemin-actions': { title: '圖解：走路的八個動作', render: CheminActions },
  feux: { title: '圖解：紅綠燈 rouge / orange / vert', render: Feux },
  'chemin-vocab': { title: '圖解：路上的單字', render: VocabChemin },
  'ordinaux-regle': { title: '圖解：數字怎麼變成序數', render: OrdinauxRegle },
  'ordinaux-immeuble': { title: '圖解：法國公寓的樓層', render: Immeuble },
  aines: { title: '圖解：-aine 大約的數量', render: VocabAines },
  fractions: { title: '圖解：分數與百分比', render: Fractions },
  'possessifs-mien': { title: '圖解：mon sac → le mien', render: PossessifsMien },
  'possessifs-son-sa': { title: '圖解：son / sa 看東西，不看主人', render: PossessifsSonSa },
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
  'vocab-boissons': { title: '圖解：Les boissons 飲料', render: VocabBoissons },
  'vocab-nourriture': { title: '圖解：La nourriture 食物', render: VocabNourriture },
  'vocab-loisirs': { title: '圖解：Les loisirs 休閒', render: VocabLoisirs },
  'vocab-sport': { title: '圖解：Le sport 運動', render: VocabSport },
  'vocab-musique': { title: '圖解：La musique 音樂', render: VocabMusique },
  'vocab-animaux': { title: '圖解：Les animaux 動物', render: VocabAnimaux },
  'vocab-contenants': { title: '圖解：容器與量詞', render: VocabContenants },
  routine: { title: '圖解：一天的作息（反身動詞）', render: Routine },
  'reflexif-reciproque': { title: '圖解：反身 vs 相互', render: ReflexifReciproque },
  'quantites-rule': { title: '圖解：有「量」，冠詞就變 de', render: QuantitesRule },
  groupes: { title: '圖解：動詞三組與過去分詞', render: Groupes },
  'pp-endings': { title: '圖解：過去分詞依字尾分類', render: PpEndings },
  'pc-steps': { title: '圖解：複合過去式作答三步驟', render: PcSteps },
  plaire: { title: '圖解：plaire 的順序跟中文相反', render: Plaire },
  'aller-venir': { title: '圖解：aller 還是 venir？', render: AllerVenir },
  'on-est-il-est': { title: '圖解：日期用 On est，時間用 Il est', render: OnEstIlEst },
}
