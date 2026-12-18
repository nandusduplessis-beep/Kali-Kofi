import { useEffect, useState } from 'react'

export default function Experience() {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let active = true
    let removeTimer = 0
    const minimum = new Promise((resolve) => window.setTimeout(resolve, 480))
    const maximum = new Promise((resolve) => window.setTimeout(resolve, 1300))
    const fonts = document.fonts?.ready ?? Promise.resolve()

    Promise.race([Promise.all([fonts, minimum]), maximum]).then(() => {
      if (!active) return
      setLeaving(true)
      removeTimer = window.setTimeout(() => setVisible(false), 720)
    })

    return () => {
      active = false
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`brand-loader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="loader-lockup">
        <img src="/assets/brand-mark.svg" alt="" width="263" height="264" />
        <img src="/assets/wordmark.svg" alt="" />
        <span>Malawi</span>
      </div>
      <span className="loader-line" />
    </div>
  )
}
