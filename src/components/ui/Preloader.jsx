import { useEffect, useRef, useState } from 'react'

const Preloader = ({ onDone }) => {
  const barRef = useRef(null)
  const numRef = useRef(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { onDone?.(); setHidden(true); return }

    let p = 0
    const id = setInterval(() => {
      p += Math.max(2, Math.round((100 - p) * 0.14))
      if (p >= 100) { p = 100; clearInterval(id); setTimeout(close, 280) }
      if (barRef.current) barRef.current.style.width = p + '%'
      if (numRef.current) numRef.current.textContent = String(p).padStart(3, '0')
    }, 90)

    function close() {
      const el = document.getElementById('pf-preloader')
      if (el) el.classList.add('done')
      document.documentElement.classList.add('loaded')
      document.dispatchEvent(new CustomEvent('pf:ready'))
      onDone?.()
      setTimeout(() => setHidden(true), 1000)
    }

    setTimeout(() => { clearInterval(id); close() }, 3200)
    return () => clearInterval(id)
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
