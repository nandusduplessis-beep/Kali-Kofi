import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function RouteManager() {
  const location = useLocation()

  useEffect(() => {
    document.title = location.pathname.replace(/\/+$/, '') === '/phoka-misuku'
      ? 'Phoka & Misuku Highlands | Kali Kofi'
      : 'Kali Kofi | Single-origin Malawi coffee'

    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1))
        target?.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo({ top: 0, left: 0 })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('motion-ready')

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'))

    if (reducedMotion) revealItems.forEach((item) => item.classList.add('is-visible'))

    let frame = 0
    const update = () => {
      frame = 0
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      root.style.setProperty('--page-progress', String(Math.min(1, window.scrollY / scrollable)))

      revealItems.forEach((item) => {
        if (item.classList.contains('is-visible')) return
        const rect = item.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) item.classList.add('is-visible')
      })
      if (reducedMotion) return

      parallaxItems.forEach((item) => {
        const scene = item.closest<HTMLElement>('[data-scene]') ?? item
        const rect = scene.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)))
        const depth = Number(item.dataset.depth ?? 0)
        item.style.setProperty('--parallax-y', `${(progress - 0.5) * depth * 2}px`)
      })
    }
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [location.pathname])

  return <div className="page-progress" aria-hidden="true" />
}
