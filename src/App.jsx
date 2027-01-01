import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import BlogList from './pages/BlogList'
import NotFound from './pages/NotFound'
import Preloader from './components/ui/Preloader'
import ScrollToTop from './components/ui/ScrollToTop'

/* Turn off Prism's automatic page scan before it loads with BlogPost. Otherwise it
   can overwrite rendered code blocks with "[object Object]", depending on timing. */
window.Prism = { ...window.Prism, manual: true }

/* Loaded on demand: the markdown renderer and code highlighter are large */
const BlogPost = lazy(() => import('./pages/BlogPost'))

/* ---- Global effects: scroll progress, reveal, cursor, split titles ---- */
const useGlobalEffects = () => {
  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches

    /* restore persisted look — always aurora (dark) */
    root.setAttribute('data-look', 'aurora')
    root.setAttribute('data-motion', reduce ? 'calm' : 'dynamic')
    if (document.visibilityState === 'visible') root.classList.add('js-anim')

    /* scroll progress bar */
    const bar = document.getElementById('pf-scroll-bar')
    const onScroll = () => {
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%'
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    /* scroll reveal via IntersectionObserver */
    const revealObs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); o.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    const observeReveals = () => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el, i) => {
        el.style.setProperty('--i', String(i % 6))
        revealObs.observe(el)
      })
    }
    observeReveals()
    const mutObs = new MutationObserver(observeReveals)
    mutObs.observe(document.body, { childList: true, subtree: true })

    /* custom cursor (desktop only) */
    if (!coarse && !reduce) {
      body.classList.add('use-cursor')
      const dot = Object.assign(document.createElement('div'), { className: 'cursor-dot' })
      const ring = Object.assign(document.createElement('div'), { className: 'cursor-ring' })
      const label = Object.assign(document.createElement('span'), { className: 'c-label' })
      ring.appendChild(label)
      body.append(dot, ring)

      let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my
      window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY
        dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`
      })
      ;(function loop() {
        rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18
        ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
        requestAnimationFrame(loop)
      })()

      document.addEventListener('mouseover', e => {
        const proj = e.target.closest('.proj-card')
        const blog = e.target.closest('.blog-card')
        const link = e.target.closest('a, button, .skill, .sk-item, .sk-tab, input, textarea')
        if (proj || blog) {
          ring.classList.add('labelled'); ring.classList.remove('hover')
          label.textContent = proj ? 'View' : 'Read'
        } else {
          ring.classList.remove('labelled'); label.textContent = ''
          ring.classList.toggle('hover', !!link)
        }
      })
    }

    /* magnetic buttons */
    const initMagnetic = () => {
      if (coarse) return
      document.querySelectorAll('[data-magnetic]').forEach(btn => {
        btn.addEventListener('pointermove', e => {
          const r = btn.getBoundingClientRect()
          btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`
        })
        btn.addEventListener('pointerleave', () => { btn.style.transform = '' })
      })
    }
    initMagnetic()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      revealObs.disconnect()
      mutObs.disconnect()
    }
  }, [])
}

function App() {
  useGlobalEffects()

  return (
    <>
      <Preloader />
      {/* Animated background */}
      <div className="bg-fx" aria-hidden="true">
        <div className="bg-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      {/* Scroll progress bar */}
      <div className="scroll-progress" id="pf-scroll-bar" aria-hidden="true" />

      <Header />
      <main>
        <Suspense fallback={<div className="blog-post-page" style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
