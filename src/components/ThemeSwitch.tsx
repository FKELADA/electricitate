// Light / dark / follow the system. The choice is kept in this browser only.
// index.html applies the stored choice before the first paint, so pages don't flash.
import { useState } from 'react'

type Theme = 'auto' | 'light' | 'dark'
const KEY = 'ee-theme'

function read(): Theme {
  try {
    const t = localStorage.getItem(KEY)
    return t === 'light' || t === 'dark' ? t : 'auto'
  } catch {
    return 'auto'
  }
}

function apply(t: Theme) {
  const root = document.documentElement
  if (t === 'auto') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', t)
  try {
    if (t === 'auto') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, t)
  } catch {
    // Private mode or blocked storage: the choice lasts for this page only.
  }
}

const OPTIONS: { id: Theme; icon: string; label: string }[] = [
  { id: 'light', icon: '☀', label: 'Light theme' },
  { id: 'auto', icon: '◐', label: 'Follow the system' },
  { id: 'dark', icon: '☾', label: 'Dark theme' },
]

export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(() => (typeof window === 'undefined' ? 'auto' : read()))
  return (
    <div className="theme-switch" role="group" aria-label="Colour theme">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          className={theme === o.id ? 'on' : ''}
          title={o.label}
          aria-label={o.label}
          aria-pressed={theme === o.id}
          onClick={() => {
            apply(o.id)
            setTheme(o.id)
          }}
        >
          {o.icon}
        </button>
      ))}
    </div>
  )
}
