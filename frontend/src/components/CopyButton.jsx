import { useEffect, useState } from 'react'

/**
 * Copy text to the clipboard. Falls back to a hidden textarea for browsers
 * (or non-HTTPS origins) where the async Clipboard API isn't available.
 */
export async function copyText(text) {
  if (!text) return false
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* permission denied or insecure context — try the fallback below */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-1000px'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/** 📋 button that briefly turns into ✅ once the text is on the clipboard. */
export function CopyButton({ text, label = '複製', className = '' }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1400)
    return () => clearTimeout(id)
  }, [copied])

  return (
    <button
      type="button"
      className={copied ? `copy-btn copied ${className}` : `copy-btn ${className}`}
      title={copied ? '已複製！' : label}
      aria-label={copied ? '已複製' : label}
      onClick={async (e) => {
        e.stopPropagation()
        if (await copyText(text)) setCopied(true)
      }}
    >
      {copied ? '✅' : '📋'}
    </button>
  )
}
