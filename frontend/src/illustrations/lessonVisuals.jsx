// Grammar diagram cards for the lesson review tab.
//
// Inline SVG, drawn in the same flat style as the Paris game scenery, so there
// is no asset pipeline and they stay sharp at any size. Colours come from CSS
// classes (see `.lv` in styles/lessons.css) that read the theme tokens, so every diagram
// follows light / dark mode. A lesson section opts in with `"visual": "<key>"`.

import { useEffect, useRef } from 'react'
import { LESSON_ILLUSTRATIONS } from './lessonIllustrations'
import { speakFrench } from '../lib/speech'
import { frenchFromLine, hasFrench } from '../lib/text'

/* --------------------------------- helpers -------------------------------- */

function T({ x, y, children, c = '', a = 'start', s = 13, w }) {
  return (
    <text x={x} y={y} className={c} textAnchor={a} fontSize={s} fontWeight={w}>
      {children}
    </text>
  )
}

/** Arrow head marker, one per colour class. */
function Defs() {
  const heads = ['ink', 'brand', 'masc', 'fem', 'ok', 'warn', 'danger', 'muted']
  return (
    <defs>
      {heads.map((h) => (
        <marker
          key={h}
          id={`lv-arrow-${h}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerUnits="userSpaceOnUse"
          markerWidth="12"
          markerHeight="12"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10Z" className={`f-${h}`} />
        </marker>
      ))}
    </defs>
  )
}

const arrow = (c) => `url(#lv-arrow-${c})`

function Person({ x, y, g = 'masc', s = 1 }) {
  // y is the feet line
  const head = <circle cx={x} cy={y - 34 * s} r={7 * s} className={`f-${g}`} />
  const body =
    g === 'fem' ? (
      <path d={`M${x} ${y - 26 * s}L${x - 11 * s} ${y}H${x + 11 * s}Z`} className={`f-${g}`} />
    ) : (
      <rect x={x - 8 * s} y={y - 26 * s} width={16 * s} height={26 * s} rx={4 * s} className={`f-${g}`} />
    )
  return (
    <g>
      {head}
      {body}
    </g>
  )
}

function Bike({ x, y, s = 1, c = 'ink' }) {
  // x,y = ground point between the wheels
  const r = 13 * s
  const lx = x - 20 * s
  const rx = x + 20 * s
  const cy = y - r
  return (
    <g className={`s-${c}`} fill="none" strokeWidth={2.4 * s} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={lx} cy={cy} r={r} />
      <circle cx={rx} cy={cy} r={r} />
      <path d={`M${lx} ${cy}L${x - 4 * s} ${cy - 18 * s}H${x + 14 * s}L${rx} ${cy}M${x - 4 * s} ${cy - 18 * s}L${x + 2 * s} ${cy}L${x + 14 * s} ${cy - 18 * s}M${x - 8 * s} ${cy - 24 * s}H${x}M${x + 14 * s} ${cy - 18 * s}L${x + 12 * s} ${cy - 26 * s}H${x + 20 * s}`} />
    </g>
  )
}

/* -------------------------------- diagrams -------------------------------- */

// ① passé composé (event, arrow) vs imparfait (state, band)
function TimelinePc() {
  return (
    <svg viewBox="0 0 420 200">
      <Defs />
      <line x1="20" y1="120" x2="400" y2="120" className="s-ink" strokeWidth="2" markerEnd={arrow('ink')} />
      <rect x="28" y="108" width="272" height="24" rx="12" className="f-warn-soft s-warn" strokeWidth="1.5" />
      <T x={124} y={124} a="middle" s={12} c="t-warn" w="700">IMPARFAIT　一段狀態・背景</T>

      <line x1="245" y1="44" x2="245" y2="104" className="s-brand" strokeWidth="3" markerEnd={arrow('brand')} />
      <circle cx="245" cy="120" r="6" className="f-brand" />
      <T x={245} y={24} a="middle" s={13} c="t-brand" w="700">PASSÉ COMPOSÉ</T>
      <T x={245} y={39} a="middle" s={11} c="t-brand">一個事件（某個時間點、做完了）</T>

      <line x1="330" y1="98" x2="330" y2="142" className="s-ink" strokeWidth="2" strokeDasharray="4 3" />
      <T x={330} y={92} a="middle" s={11} c="t-muted">maintenant 現在</T>
      <T x={30} y={146} s={11} c="t-muted">過去</T>
      <T x={392} y={146} a="end" s={11} c="t-muted">未來</T>

      <T x={210} y={172} a="middle" s={13}>
        Il <tspan className="t-warn" fontWeight="700">pleuvait</tspan> quand je{' '}
        <tspan className="t-brand" fontWeight="700">suis sorti</tspan>.
      </T>
      <T x={210} y={190} a="middle" s={11} c="t-muted">我出門的時候正在下雨。（下雨＝背景，出門＝事件）</T>
    </svg>
  )
}

// ② il y a / depuis / pendant / dans on one shared "now"
function TimelineDuree() {
  const NOW = 300
  const rows = [
    { y: 70, k: 'il y a', zh: '…之前（一個點）', c: 'danger', ex: 'Je suis arrivé il y a 3 jours.' },
    { y: 125, k: 'depuis', zh: '從…到現在還在', c: 'ok', ex: "J'habite ici depuis 3 ans." },
    { y: 180, k: 'pendant', zh: '持續多久（已結束）', c: 'warn', ex: "J'ai habité ici pendant 3 ans." },
    { y: 235, k: 'dans', zh: '…之後（未來）', c: 'brand', ex: 'Je pars dans 3 jours.' },
  ]
  return (
    <svg viewBox="0 0 420 275">
      <Defs />
      <line x1={NOW} y1="34" x2={NOW} y2="252" className="s-ink" strokeWidth="2" strokeDasharray="4 3" />
      <T x={NOW} y={26} a="middle" s={11} c="t-muted">maintenant 現在</T>
      {rows.map((r) => (
        <g key={r.k}>
          <T x={8} y={r.y - 4} s={14} c={`t-${r.c}`} w="700">{r.k}</T>
          <T x={8} y={r.y + 12} s={10.5} c="t-muted">{r.zh}</T>
          <line x1="120" y1={r.y} x2="410" y2={r.y} className="s-muted" strokeWidth="1.5" />
          <T x={120} y={r.y + 30} s={10.5} c="t-text2">{r.ex}</T>
        </g>
      ))}
      {/* il y a: a point in the past, measured back from now */}
      <circle cx="185" cy="70" r="6" className="f-danger" />
      <path d={`M185 60Q242 40 ${NOW - 4} 60`} fill="none" className="s-danger" strokeWidth="1.5" strokeDasharray="3 3" markerEnd={arrow('danger')} />
      <T x={242} y={44} a="middle" s={10} c="t-danger">3 jours</T>
      {/* depuis: started in the past, still going */}
      <circle cx="185" cy="125" r="5" className="f-ok" />
      <line x1="185" y1="125" x2={NOW + 40} y2="125" className="s-ok" strokeWidth="6" strokeLinecap="round" markerEnd={arrow('ok')} />
      {/* pendant: a closed stretch in the past */}
      <line x1="140" y1="180" x2="250" y2="180" className="s-warn" strokeWidth="6" strokeLinecap="round" />
      <line x1="140" y1="170" x2="140" y2="190" className="s-warn" strokeWidth="2" />
      <line x1="250" y1="170" x2="250" y2="190" className="s-warn" strokeWidth="2" />
      {/* dans: a point in the future, measured forward from now */}
      <circle cx="385" cy="235" r="6" className="f-brand" />
      <path d={`M${NOW + 4} 225Q343 205 381 225`} fill="none" className="s-brand" strokeWidth="1.5" strokeDasharray="3 3" markerEnd={arrow('brand')} />
      <T x={343} y={209} a="middle" s={10} c="t-brand">3 jours</T>
    </svg>
  )
}

// ③ the house of être
function MaisonEtre() {
  return (
    <svg viewBox="0 0 420 310">
      <Defs />
      {/* house */}
      <path d="M120 100L210 40L300 100" className="f-brand-soft s-brand" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="130" y="100" width="160" height="170" className="f-surface s-brand" strokeWidth="2.5" />
      <T x={210} y={86} a="middle" s={12} c="t-brand" w="700">ÊTRE</T>
      <T x={210} y={24} a="middle" s={12} w="700">naître ↔ mourir</T>
      <T x={210} y={36} a="middle" s={10} c="t-muted">出生 ↔ 死亡（né / mort）</T>

      {/* stairs */}
      <path d="M150 250H170V230H190V210H210V190H230V170H250" fill="none" className="s-ink" strokeWidth="2" />
      <line x1="160" y1="228" x2="236" y2="152" className="s-ok" strokeWidth="2" markerEnd={arrow('ok')} />
      <T x={176} y={176} s={12} c="t-ok" w="700" a="middle">monter</T>
      <line x1="272" y1="152" x2="272" y2="236" className="s-danger" strokeWidth="2" markerEnd={arrow('danger')} />
      <T x={262} y={147} s={11} c="t-danger" w="700" a="middle">descendre</T>

      {/* someone staying inside */}
      <Person x={168} y={150} g="fem" s={0.8} />
      <T x={182} y={130} s={11} c="t-fem" w="700">rester</T>

      {/* door */}
      <rect x="196" y="230" width="28" height="40" rx="3" className="f-warn-soft s-warn" strokeWidth="2" />

      {/* left: coming in */}
      <line x1="12" y1="130" x2="122" y2="130" className="s-ok" strokeWidth="2" markerEnd={arrow('ok')} />
      <T x={14} y={124} s={12} c="t-ok" w="700">venir</T>
      <line x1="12" y1="180" x2="122" y2="180" className="s-ok" strokeWidth="2" markerEnd={arrow('ok')} />
      <T x={14} y={174} s={12} c="t-ok" w="700">arriver</T>
      <path d="M40 262H190" fill="none" className="s-ok" strokeWidth="2" markerEnd={arrow('ok')} />
      <T x={14} y={256} s={12} c="t-ok" w="700">entrer</T>

      {/* right: going out */}
      <line x1="298" y1="130" x2="408" y2="130" className="s-danger" strokeWidth="2" markerEnd={arrow('danger')} />
      <T x={406} y={124} a="end" s={12} c="t-danger" w="700">aller</T>
      <line x1="298" y1="180" x2="408" y2="180" className="s-danger" strokeWidth="2" markerEnd={arrow('danger')} />
      <T x={406} y={174} a="end" s={12} c="t-danger" w="700">partir</T>
      <path d="M230 262H392" fill="none" className="s-danger" strokeWidth="2" markerEnd={arrow('danger')} />
      <T x={406} y={256} a="end" s={12} c="t-danger" w="700">sortir</T>

      {/* window + tomber */}
      <rect x="252" y="108" width="26" height="22" className="f-brand-soft s-brand" strokeWidth="1.5" />
      <path d="M292 88Q314 92 318 116" fill="none" className="s-warn" strokeWidth="2" strokeDasharray="3 3" markerEnd={arrow('warn')} />
      <T x={318} y={84} s={11} c="t-warn" w="700">tomber 跌倒</T>

      {/* ground: passer / retourner */}
      <line x1="10" y1="270" x2="410" y2="270" className="s-muted" strokeWidth="2" />
      <line x1="40" y1="292" x2="200" y2="292" className="s-brand" strokeWidth="2" markerEnd={arrow('brand')} />
      <T x={44} y={287} s={11} c="t-brand" w="700">passer 經過</T>
      <path d="M380 296H240" fill="none" className="s-brand" strokeWidth="2" markerEnd={arrow('brand')} />
      <T x={376} y={287} a="end" s={11} c="t-brand" w="700">retourner 返回</T>
    </svg>
  )
}

// ④ agreement of the past participle with être
function AccordPp() {
  const cell = (x, y, people, before, suffix, note) => (
    <g>
      <rect x={x} y={y} width="190" height="78" rx="10" className="f-surface2 s-muted" strokeWidth="1" />
      {people.map((g, i) => (
        <Person key={i} x={x + 22 + i * 22} y={y + 56} g={g} s={0.85} />
      ))}
      <T x={x + 74} y={y + 34} s={13}>
        {before}
        <tspan className={suffix ? 't-fem' : ''} fontWeight="800">
          {suffix}
        </tspan>
      </T>
      <T x={x + 74} y={y + 54} s={10.5} c="t-muted">{note}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 230">
      <T x={115} y={18} a="middle" s={12} w="700">單數</T>
      <T x={315} y={18} a="middle" s={12} w="700">複數</T>
      {cell(20, 28, ['masc'], 'Il est parti', '', '陽性：不變')}
      {cell(220, 28, ['masc', 'fem'], 'Ils sont parti', 's', '有一位男性 → 陽性複數')}
      {cell(20, 116, ['fem'], 'Elle est parti', 'e', '陰性：加 e')}
      {cell(220, 116, ['fem', 'fem'], 'Elles sont parti', 'es', '全是女生：加 es')}
      <T x={210} y={216} a="middle" s={11.5} c="t-muted">
        只有用 être 才配合；用 avoir 不變：Elle a <tspan fontWeight="700">mangé</tspan>（不是 mangée）
      </T>
    </svg>
  )
}

// ⑤ ce vélo-ci / celui-ci (near) vs ce vélo-là / celui-là (far)
function CeCiLa() {
  return (
    <svg viewBox="0 0 420 210">
      <Defs />
      <line x1="10" y1="160" x2="410" y2="160" className="s-muted" strokeWidth="2" />
      <Person x={40} y={160} g="masc" />
      <Bike x={130} y={160} c="brand" />
      <g opacity="0.75">
        <Bike x={345} y={160} s={0.7} c="warn" />
      </g>
      <line x1="62" y1="118" x2="104" y2="118" className="s-brand" strokeWidth="2" markerEnd={arrow('brand')} />
      <line x1="170" y1="128" x2="320" y2="128" className="s-warn" strokeWidth="2" strokeDasharray="5 4" markerEnd={arrow('warn')} />

      <T x={130} y={52} a="middle" s={14} c="t-brand" w="800">celui-ci</T>
      <T x={130} y={70} a="middle" s={11.5} c="t-brand">ce vélo-ci 這台</T>
      <T x={130} y={86} a="middle" s={11} c="t-muted">-ci ← ici 這裡（近）</T>

      <T x={345} y={52} a="middle" s={14} c="t-warn" w="800">celui-là</T>
      <T x={345} y={70} a="middle" s={11.5} c="t-warn">ce vélo-là 那台</T>
      <T x={345} y={86} a="middle" s={11} c="t-muted">-là ← là 那裡・là-bas 那邊（遠）</T>

      <T x={210} y={186} a="middle" s={12.5}>
        <tspan className="t-brand" fontWeight="700">Celui-ci</tspan> est à Paul,{' '}
        <tspan className="t-warn" fontWeight="700">celui-là</tspan> est à Léa.
      </T>
      <T x={210} y={203} a="middle" s={10.5} c="t-muted">vélo 是陽性 → celui；moto 陰性 → celle；複數 ceux / celles</T>
    </svg>
  )
}

// ⑥ the three road signs + a little route map
function Directions() {
  const sign = (cx, d, label, zh) => (
    <g>
      <circle cx={cx} cy="52" r="32" className="f-surface s-ink" strokeWidth="4" />
      <path d={d} fill="none" className="s-ink" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <T x={cx} y={104} a="middle" s={12} w="700">{label}</T>
      <T x={cx} y={119} a="middle" s={10.5} c="t-muted">{zh}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 362">
      <Defs />
      {sign(75, 'M84 70V52Q84 40 72 40H60M66 32L58 40L66 48', 'à gauche', '左轉')}
      {sign(210, 'M210 72V34M200 44L210 32L220 44', 'tout droit', '直走')}
      {sign(345, 'M336 70V52Q336 40 348 40H360M354 32L362 40L354 48', 'à droite', '右轉')}

      {/* map */}
      <rect x="10" y="138" width="400" height="162" rx="12" className="f-surface2 s-muted" strokeWidth="1" />
      <rect x="96" y="148" width="36" height="142" className="f-road" />
      <rect x="20" y="196" width="380" height="36" className="f-road" />
      {/* river + bridge */}
      <rect x="282" y="148" width="34" height="142" className="f-brand-soft" />
      <rect x="276" y="192" width="46" height="44" rx="3" className="f-road s-ink" strokeWidth="1.5" />
      <T x={299} y={252} a="middle" s={10.5} c="t-muted">un pont</T>
      {/* traffic light */}
      <rect x="138" y="160" width="14" height="32" rx="4" className="f-ink" />
      <circle cx="145" cy="168" r="3.5" className="f-danger" />
      <circle cx="145" cy="183" r="3.5" className="f-ok" />
      <T x={158} y={174} s={10.5} c="t-muted">un feu</T>
      <T x={30} y={190} s={10.5} c="t-muted">un carrefour</T>
      <T x={30} y={248} s={10.5} c="t-muted">une rue</T>
      {/* route */}
      <path d="M114 276V214H384" fill="none" className="s-brand" strokeWidth="3.5" strokeDasharray="7 5" strokeLinecap="round" markerEnd={arrow('brand')} />
      <circle cx="114" cy="280" r="7" className="f-brand" />
      <T x={128} y={284} s={11} c="t-brand" w="700">vous êtes ici</T>
      <path d="M388 196V172" className="s-danger" strokeWidth="2" />
      <path d="M388 172H404L398 178L404 184H388Z" className="f-danger" />
      <T x={404} y={166} a="end" s={11} c="t-danger" w="700">la gare</T>
      <T x={210} y={322} a="middle" s={11.5} c="t-text2">Allez tout droit, au feu tournez à droite,</T>
      <T x={210} y={338} a="middle" s={11.5} c="t-text2">puis traversez le pont.</T>
      <T x={210} y={355} a="middle" s={10.5} c="t-muted">直走，在紅綠燈右轉，然後過橋。</T>
    </svg>
  )
}

// ⑦ where the indirect object pronoun goes
function PronounPosition() {
  const box = (x, y, w, text, c = 'f-surface2', tc = '') => (
    <g>
      <rect x={x} y={y} width={w} height="32" rx="8" className={`${c} s-muted`} strokeWidth="1" />
      <T x={x + w / 2} y={y + 21} a="middle" s={13.5} c={tc} w="700">{text}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 250">
      <Defs />
      {box(20, 20, 70, 'Paul')}
      {box(98, 20, 70, 'parle')}
      {box(176, 20, 92, 'à Marie', 'f-warn-soft', 't-warn')}
      <T x={282} y={41} s={11} c="t-muted">跟 Marie 說話</T>

      {box(20, 120, 70, 'Paul')}
      {box(98, 120, 54, 'lui', 'f-brand-soft', 't-brand')}
      {box(160, 120, 70, 'parle')}
      <T x={244} y={141} s={11} c="t-muted">跟她說話</T>

      <path d="M222 56Q210 96 132 116" fill="none" className="s-brand" strokeWidth="2.5" markerEnd={arrow('brand')} />
      <T x={230} y={92} s={11} c="t-brand" w="700">à + 人 → 換成代名詞，搬到動詞前面</T>

      <rect x="20" y="172" width="380" height="64" rx="10" className="f-surface2 s-muted" strokeWidth="1" />
      {['me', 'te', 'lui', 'nous', 'vous', 'leur'].map((p, i) => (
        <g key={p}>
          <T x={52 + i * 63} y={198} a="middle" s={14} w="800" c={p === 'lui' || p === 'leur' ? 't-brand' : ''}>{p}</T>
          <T x={52 + i * 63} y={216} a="middle" s={10.5} c="t-muted">{['我', '你', '他／她', '我們', '您／你們', '他們'][i]}</T>
        </g>
      ))}
      <T x={210} y={231} a="middle" s={9.5} c="t-brand">lui、leur 不分男女</T>
    </svg>
  )
}

// ⑧ je / me glue to the verb, moi stands alone
function TroisMoi() {
  const glued = (x, y, pro, verb, c) => (
    <g>
      <rect x={x} y={y} width="50" height="30" rx="8" className={`f-${c}-soft s-${c}`} strokeWidth="1.5" />
      <T x={x + 25} y={y + 20} a="middle" s={13} c={`t-${c}`} w="800">{pro}</T>
      <rect x={x + 50} y={y} width="72" height="30" rx="8" className="f-surface2 s-muted" strokeWidth="1" />
      <T x={x + 86} y={y + 20} a="middle" s={13} w="700">{verb}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 230">
      <T x={72} y={22} a="middle" s={14} c="t-brand" w="800">je</T>
      <T x={72} y={38} a="middle" s={10.5} c="t-muted">主詞，黏在動詞前</T>
      {glued(10, 52, 'Je', 'pars', 'brand')}

      <T x={210} y={22} a="middle" s={14} c="t-ok" w="800">me</T>
      <T x={210} y={38} a="middle" s={10.5} c="t-muted">受詞，黏在動詞前</T>
      <T x={150} y={72} s={13} w="700">Il</T>
      {glued(166, 52, 'me', 'regarde', 'ok')}

      <T x={350} y={22} a="middle" s={14} c="t-warn" w="800">moi</T>
      <T x={350} y={38} a="middle" s={10.5} c="t-muted">獨立，不黏動詞</T>
      {['avec moi', 'Moi !', 'Paul et moi', "C'est moi."].map((t, i) => (
        <g key={t}>
          <rect x="300" y={52 + i * 36} width="100" height="28" rx="14" className="f-warn-soft s-warn" strokeWidth="1.5" />
          <T x={350} y={71 + i * 36} a="middle" s={12} c="t-warn" w="700">{t}</T>
        </g>
      ))}

      <rect x="10" y="110" width="272" height="86" rx="10" className="f-surface2 s-muted" strokeWidth="1" />
      <T x={22} y={134} s={12} w="700">判斷：這個「我」有沒有貼著動詞？</T>
      <T x={22} y={156} s={12}>
        貼著 → <tspan className="t-brand" fontWeight="700">je</tspan>（主詞）／
        <tspan className="t-ok" fontWeight="700">me</tspan>（受詞）
      </T>
      <T x={22} y={178} s={12}>
        沒貼著 → <tspan className="t-warn" fontWeight="700">moi</tspan>（et / ou、介係詞、c'est、單獨）
      </T>
      <T x={210} y={220} a="middle" s={11} c="t-muted">
        Mes parents et <tspan className="t-warn" fontWeight="700">moi</tspan>,{' '}
        <tspan className="t-brand" fontWeight="700">nous</tspan> allons voyager.（英文：my parents and I）
      </T>
    </svg>
  )
}

// ⑨ map exercise: the walk to the town hall, step by step
function ItineraireMairie() {
  const step = (n, x, y) => (
    <g key={n}>
      <circle cx={x} cy={y} r="11" className="f-surface s-brand" strokeWidth="2.5" />
      <T x={x} y={y + 4.5} a="middle" s={12} c="t-brand" w="800">{n}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 400">
      <Defs />
      <rect x="10" y="10" width="400" height="380" rx="12" className="f-surface2 s-muted" strokeWidth="1" />
      {/* river with a quay on its left bank */}
      <rect x="40" y="10" width="30" height="380" className="f-brand-soft" />
      <text x="55" y="250" className="t-brand" fontSize="11" fontWeight="700" textAnchor="middle" transform="rotate(-90 55 250)">
        la rivière
      </text>
      <rect x="14" y="10" width="24" height="380" className="f-road" />
      {/* streets */}
      <rect x="14" y="48" width="396" height="24" className="f-road" />
      <rect x="248" y="10" width="24" height="252" className="f-road" />
      <rect x="248" y="238" width="162" height="24" className="f-road" />
      <rect x="295" y="250" width="20" height="140" className="f-road" />
      <rect x="350" y="250" width="20" height="92" className="f-road" />
      <rect x="350" y="318" width="60" height="24" className="f-road" />
      {/* bridge */}
      <rect x="34" y="44" width="42" height="32" rx="3" className="f-road s-ink" strokeWidth="1.5" />
      <T x={55} y={92} a="middle" s={10.5} c="t-muted">le pont</T>
      <T x={300} y={40} s={10.5} c="t-muted">le carrefour</T>
      <text x="238" y="160" className="t-muted" fontSize="10.5" textAnchor="middle" transform="rotate(-90 238 160)">
        l'avenue du Parc
      </text>
      <T x={322} y={384} s={9.5} c="t-muted">1ʳᵉ rue</T>
      <T x={374} y={300} s={9.5} c="t-muted">2ᵉ rue</T>
      {/* town hall on the right-hand pavement */}
      <rect x="362" y="348" width="44" height="36" rx="3" className="f-warn-soft s-warn" strokeWidth="1.5" />
      <path d="M362 348L384 336L406 348Z" className="f-warn" />
      <T x={384} y={372} a="middle" s={10.5} c="t-warn" w="800">Mairie</T>
      {/* route */}
      <path
        d="M26 378V60H260V250H360V330"
        fill="none"
        className="s-brand"
        strokeWidth="3"
        strokeDasharray="7 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M360 330H394" fill="none" className="s-brand" strokeWidth="3" strokeDasharray="7 5" markerEnd={arrow('brand')} />
      <circle cx="26" cy="380" r="6" className="f-brand" />
      <T x={78} y={384} s={10.5} c="t-brand" w="700">départ 出發</T>
      {step(1, 26, 220)}
      {step(2, 55, 60)}
      {step(3, 260, 60)}
      {step(4, 260, 160)}
      {step(5, 260, 250)}
      {step(6, 360, 250)}
      {step(7, 360, 330)}
      {/* the left/right reminder */}
      <rect x="88" y="270" width="150" height="64" rx="8" className="f-surface s-warn" strokeWidth="1.5" />
      <T x={163} y={290} a="middle" s={11} c="t-warn" w="800">🧭 左右用走路的人看</T>
      <T x={163} y={308} a="middle" s={10.5}>⑤ 面向下方走到底：</T>
      <T x={163} y={324} a="middle" s={10.5}>左手 ＝ 地圖的右邊</T>
    </svg>
  )
}

// ⑩ jusqu'à (the whole way, up to a point) vs à (just that point)
function Jusqua() {
  const chip = (x, y, fr, zh) => (
    <g key={fr}>
      <rect x={x} y={y} width="186" height="34" rx="17" className="f-brand-soft s-brand" strokeWidth="1.5" />
      <T x={x + 93} y={y + 15} a="middle" s={12} c="t-brand" w="800">{fr}</T>
      <T x={x + 93} y={y + 29} a="middle" s={9.5} c="t-muted">{zh}</T>
    </g>
  )
  return (
    <svg viewBox="0 0 420 296">
      <Defs />
      <rect x="10" y="78" width="320" height="28" className="f-road" />
      <rect x="320" y="30" width="32" height="124" className="f-road" />
      <rect x="352" y="78" width="58" height="28" className="f-road" />
      <Person x={34} y={100} g="masc" s={0.9} />
      <line x1="52" y1="62" x2="312" y2="62" className="s-brand" strokeWidth="3" markerEnd={arrow('brand')} />
      <line x1="52" y1="54" x2="52" y2="70" className="s-brand" strokeWidth="3" />
      <T x={182} y={30} a="middle" s={13} c="t-brand" w="800">Allez jusqu'au carrefour.</T>
      <T x={182} y={48} a="middle" s={10.5} c="t-brand">jusqu'à：整段路，一直走到終點</T>
      <circle cx="336" cy="92" r="8" className="f-danger" />
      <T x={336} y={176} a="middle" s={13} c="t-danger" w="800">Tournez au carrefour.</T>
      <T x={336} y={192} a="middle" s={10.5} c="t-danger">à：只是那一個點</T>
      <T x={120} y={134} a="middle" s={10.5} c="t-muted">jusque + à → jusqu'à</T>
      <T x={120} y={150} a="middle" s={10.5} c="t-muted">à 遇到冠詞照樣合併 ↓</T>
      {chip(20, 210, "jusqu'au carrefour", 'à + le = au')}
      {chip(214, 210, "jusqu'à la gare", 'à + la 不變')}
      {chip(20, 252, "jusqu'à l'hôtel", "母音前 à l'")}
      {chip(214, 252, "jusqu'aux feux", 'à + les = aux')}
    </svg>
  )
}

/* -------------------------------- registry -------------------------------- */

export const LESSON_VISUALS = {
  'timeline-pc': { title: '圖解：passé composé vs imparfait', render: TimelinePc },
  'timeline-duree': { title: '圖解：il y a / depuis / pendant / dans', render: TimelineDuree },
  'maison-etre': { title: '圖解：ÊTRE 之家 — 移動的動詞用 être', render: MaisonEtre },
  'accord-pp': { title: '圖解：用 être 時過去分詞的配合', render: AccordPp },
  'ce-ci-la': { title: '圖解：這個（-ci）和那個（-là）', render: CeCiLa },
  directions: { title: '圖解：三個方向與指路地圖', render: Directions },
  'pronoun-position': { title: '圖解：à + 人 → lui，放到動詞前面', render: PronounPosition },
  'trois-moi': { title: '圖解：je / me / moi 怎麼選', render: TroisMoi },
  'itineraire-mairie': { title: '地圖：跟著編號走到市政府', render: ItineraireMairie },
  jusqua: { title: "圖解：jusqu'au 一路走到底 vs au 一個點", render: Jusqua },
  ...LESSON_ILLUSTRATIONS,
}

// Everything in a picture that can carry French. Each match that really holds
// French (not just a Chinese label) becomes tap-to-speak.
const SPEAKABLE =
  'text, .il-fr, .il-say, .il-list li, .il-chip, .il-bubble, .il-formula, .il-col-head, .il-person > span, .il-months li'

function sayText(el) {
  return frenchFromLine(el.textContent || '').trim()
}

export default function LessonVisual({ id }) {
  const v = LESSON_VISUALS[id]
  const ref = useRef(null)

  // Mark the speakable bits once the picture is drawn.
  useEffect(() => {
    const root = ref.current
    if (!root) return
    for (const el of root.querySelectorAll(SPEAKABLE)) {
      const say = sayText(el)
      if (!hasFrench(say)) continue
      el.classList.add('lv-say')
      el.setAttribute('data-say', say)
      el.setAttribute('tabindex', '0')
      el.setAttribute('role', 'button')
      el.setAttribute('aria-label', `唸「${say}」`)
    }
  }, [id])

  if (!v) return null
  const Render = v.render

  function play(el) {
    speakFrench(el.getAttribute('data-say'))
    el.classList.add('lv-playing')
    setTimeout(() => el.classList.remove('lv-playing'), 900)
  }

  return (
    <figure className="lv">
      <figcaption className="lv-title">
        🖼️ {v.title}
        <span className="lv-hint">🔊 點圖上的法文聽發音</span>
      </figcaption>
      <div
        ref={ref}
        className="lv-canvas"
        role="group"
        aria-label={v.title}
        onClick={(e) => {
          const el = e.target.closest?.('.lv-say')
          if (el && ref.current?.contains(el)) play(el)
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return
          const el = e.target.closest?.('.lv-say')
          if (!el) return
          e.preventDefault()
          play(el)
        }}
      >
        <Render />
      </div>
    </figure>
  )
}
