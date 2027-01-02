import { useEffect, useRef } from 'react'
import { RequestCvButton } from '../ui/RequestCv'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
)

const Hero = ({ onRequestCv }) => {
  const canvasRef = useRef(null)
  const heroRef = useRef(null)
  const typeRef = useRef(null)

  /* ---- Constellation canvas ---- */
  useEffect(() => {
    const cv = canvasRef.current
    const hero = heroRef.current
    if (!cv || !hero) return
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    let pts = [], mouse = { x: -999, y: -999 }, raf
    let w, h, dpr

    const accent = () => (getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb') || '47,134,255').trim()

    const resize = () => {
      const r = hero.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      cv.width = w * dpr; cv.height = h * dpr
      cv.style.width = w + 'px'; cv.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(72, Math.round(w * h / 19000))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        r: Math.random() * 1.6 + .6
      }))
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      const rgb = accent()
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const dm = Math.hypot(dx, dy)
        const near = dm < 150
        ctx.beginPath()
        ctx.arc(p.x, p.y, near ? p.r + 1.1 : p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb},${near ? .9 : .4})`
        ctx.fill()
        if (near) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(${rgb},${.5 * (1 - dm / 150)})`
          ctx.lineWidth = 1; ctx.stroke()
        }
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 116) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${rgb},${.13 * (1 - d / 116)})`
            ctx.lineWidth = 1; ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    hero.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    })
    hero.addEventListener('pointerleave', () => { mouse.x = -999; mouse.y = -999 })

    // Draw only while the hero is on screen
    const visible = new IntersectionObserver(entries => {
      cancelAnimationFrame(raf)
      if (entries[entries.length - 1].isIntersecting) frame()
    })
    visible.observe(hero)

    return () => {
      visible.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  /* ---- Hero entrance + typewriter ---- */
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let started = false
    let stopType = null

    const run = () => {
      if (started) return
      started = true
      clearTimeout(fallback)
      if (!reduce) {
        hero.classList.add('animate')
        requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('loaded')))
        setTimeout(() => hero.classList.add('loaded'), 160)
      }
      stopType = startType()
    }

    const onReady = () => run()
    document.addEventListener('pf:ready', onReady)
    const fallback = setTimeout(run, 3600)
    if (!document.getElementById('pf-preloader')) run()

    function startType() {
      const el = typeRef.current
      if (!el || reduce) return () => {}
      const words = ['Software Engineer', 'Full-Stack Developer', 'Problem Solver', 'IT Consultant']
      let wi = 0, ci = 0, deleting = false, tid
      function tick() {
        const w = words[wi]
        el.textContent = w.slice(0, ci)
        if (!deleting && ci < w.length) { ci++; tid = setTimeout(tick, 70) }
        else if (!deleting && ci === w.length) { deleting = true; tid = setTimeout(tick, 1500) }
        else if (deleting && ci > 0) { ci--; tid = setTimeout(tick, 36) }
        else { deleting = false; wi = (wi + 1) % words.length; tid = setTimeout(tick, 320) }
      }
      tid = setTimeout(tick, 900)
      return () => clearTimeout(tid)
    }

    return () => {
      document.removeEventListener('pf:ready', onReady)
      clearTimeout(fallback)
      if (stopType) stopType()
    }
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />

      {/* Rotating availability seal */}
      <div className="seal" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs><path id="sealPath" d="M50,50 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
          <text><textPath href="#sealPath" startOffset="0">OPEN TO INTERESTING PROJECTS • LET'S TALK • </textPath></text>
        </svg>
        <span className="seal-core">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9"/>
          </svg>
        </span>
      </div>

      <div className="wrap hero-inner">
        <span className="eyebrow fade-up d1">Hi there, I'm</span>
        <h1>
          <span className="line"><span>Chamara</span></span>
          <span className="line"><span className="grad">Dilshan</span></span>
        </h1>
        <p className="role fade-up d2">
          <span ref={typeRef}>Software Engineer</span>
          <span className="cursor-blink">|</span>
        </p>
        <p className="hero-lead fade-up d3">
          I provide reliable IT solutions and build modern, scalable software focused on performance, usability, and solving real-world problems.
        </p>
        <div className="hero-cta fade-up d4">
          <a href="#projects" className="btn btn-primary" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View My Work <ArrowIcon />
          </a>
          <a href="#contact" className="btn btn-ghost" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Get In Touch
          </a>
          <RequestCvButton onClick={onRequestCv} />
          <span className="status-pill" style={{ marginLeft: '6px' }}>
            <span className="status-dot" />
            Open to interesting projects
          </span>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span className="mouse" />
        Scroll
      </div>
    </section>
  )
}

export default Hero
