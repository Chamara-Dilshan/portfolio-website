import { useEffect, useRef, useState } from 'react'

const SEEN_KEY = 'pf_intro_seen'

/* Storage can be blocked by the browser; the intro then simply plays again */
const introSeen = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}
const markIntroSeen = () => {
  try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* ignore */ }
}

const Preloader = ({ onDone }) => {
  const barRef = useRef(null)
  const numRef = useRef(null)
  const [hidden, setHidden] = useState(introSeen) // plays once per visit

  useEffect(() => {
    if (hidden) { onDone?.(); return }
    markIntroSeen()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { onDone?.(); setHidden(true); return }

    let p = 0
    let closed = false
    const id = setInterval(() => {
      p += Math.max(5, Math.round((100 - p) * 0.25))
      if (p >= 100) { p = 100; clearInterval(id); setTimeout(close, 80) }
      if (barRef.current) barRef.current.style.width = p + '%'
      if (numRef.current) numRef.current.textContent = String(p).padStart(3, '0')
    }, 40)

    function close() {
      if (closed) return
      closed = true
      const el = document.getElementById('pf-preloader')
      if (el) el.classList.add('done')
      document.documentElement.classList.add('loaded')
      document.dispatchEvent(new CustomEvent('pf:ready'))
      onDone?.()
      setTimeout(() => setHidden(true), 700)
    }

    setTimeout(() => { clearInterval(id); close() }, 1500)
    return () => clearInterval(id)
    // Runs once, when the page first loads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (hidden) return null

  return (
    <div className="preloader" id="pf-preloader">
      <div className="pl-inner">
        <img src="/logo.png" alt="CD" className="pl-logo" />
        <div className="pl-bar"><span className="pl-bar-fill" ref={barRef} /></div>
        <div className="pl-count">Loading <b ref={numRef}>000</b></div>
      </div>
    </div>
  )
}

export default Preloader
