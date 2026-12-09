// Page furniture shared by every view: headers, panels, empty states,
// segmented controls, progress indicators and the search field.

import { useRef } from 'react'

export function PageHeader({ icon, title, description, actions, children }) {
  return (
    <header className="page-head">
      <div className="page-head-main">
        <h1 className="page-title">
          {icon && <span aria-hidden="true">{icon}</span>} {title}
        </h1>
        {description && <p className="page-desc">{description}</p>}
        {children}
      </div>
      {actions && <div className="page-head-actions">{actions}</div>}
    </header>
  )
}

export function Panel({ title, sub, actions, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      {(title || actions) && (
        <div className="panel-head">
          <div>
            {title && <h2 className="panel-title">{title}</h2>}
            {sub && <p className="panel-sub">{sub}</p>}
          </div>
          {actions && <div className="panel-actions">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

export function EmptyState({ icon = '🔍', title, children, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">
        {icon}
      </span>
      <p className="empty-title">{title}</p>
      {children && <p className="empty-body">{children}</p>}
      {action}
    </div>
  )
}

/** Segmented control used for levels / scopes / modes. */
export function Segmented({ options, value, onChange, ariaLabel }) {
  return (
    <div className="segmented" role="group" aria-label={ariaLabel}>
      {options.map((o) => {
        const key = o.key ?? o
        const label = o.label ?? o
        return (
          <button
            key={key}
            type="button"
            className={key === value ? 'segment active' : 'segment'}
            aria-pressed={key === value}
            onClick={() => onChange(key)}
          >
            {label}
            {o.count != null && <span className="segment-count">{o.count}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function ProgressBar({ value, max = 100, tone = 'brand', label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div
      className={`progress-track tone-${tone}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** Circular daily-goal indicator (pure CSS conic gradient). */
export function ProgressRing({ value, max, caption, sub }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className="ring" style={{ '--ring-pct': `${pct}%` }}>
      <div className="ring-inner">
        <span className="ring-value">{value}</span>
        <span className="ring-max">/ {max}</span>
      </div>
      {caption && <span className="ring-caption">{caption}</span>}
      {sub && <span className="ring-sub">{sub}</span>}
    </div>
  )
}

export function SearchField({ value, onChange, placeholder, autoFocus, onSubmit, inputRef }) {
  const localRef = useRef(null)
  const ref = inputRef ?? localRef
  return (
    <form
      className="search-field"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(value)
      }}
    >
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        ref={ref}
        className="search-input"
        type="search"
        placeholder={placeholder}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" className="search-clear" aria-label="清除搜尋" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </form>
  )
}
