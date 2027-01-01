import { useEffect, useRef } from 'react'
import { projects } from '../../data/projects'
import { services } from '../../data/services'
import { allSkills, skillCategories } from '../../data/skills'

const metrics = [
  { count: projects.length, suffix: '+', label: 'Projects Built' },
  { count: allSkills.length, suffix: '+', label: 'Technologies' },
  { count: skillCategories.length, suffix: '', label: 'Skill Areas' },
  { count: services.length, suffix: '', label: 'Service Areas' },
]

const CountUp = ({ target, suffix }) => {
  const elRef = useRef(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { el.textContent = target + suffix; return }

    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return
        obs.disconnect()
        const dur = 1300, t0 = performance.now()
        const step = t => {
          const k = Math.min((t - t0) / dur, 1)
          const ease = 1 - Math.pow(1 - k, 3)
          el.textContent = Math.round(target * ease) + suffix
          if (k < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, suffix])

  return <span ref={elRef}>{target}{suffix}</span>
}

const Metrics = () => (
  <section className="metrics" aria-label="At a glance">
    <div className="wrap">
      <div className="metrics-band reveal">
        {metrics.map(m => (
          <div key={m.label} className="metric">
            <div className="m-num">
              <CountUp target={m.count} suffix={m.suffix} />
            </div>
            <div className="m-lbl">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Metrics
