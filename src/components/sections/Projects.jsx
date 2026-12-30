import { useState, useEffect, useRef } from 'react'
import { projects } from '../../data/projects'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
)
const ExtIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9"/>
  </svg>
)
const GitIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2z"/>
  </svg>
)
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
  </svg>
)
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
)

/* ---- Project Detail Modal ---- */
const Modal = ({ project, onClose }) => {
  const [progress, setProgress] = useState(0)
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('modal-open')
    return () => document.body.classList.remove('modal-open')
  }, [])

  // Move focus into the dialog on open, and back to the card's button on close
  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus({ preventScroll: true })
    return () => opener?.focus?.({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panelRef.current) return

      // Keep Tab inside the dialog
      const items = panelRef.current.querySelectorAll('button, a[href], [tabindex="0"]')
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (!panelRef.current.contains(active)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleScroll = e => {
    const el = e.target
    const max = el.scrollHeight - el.clientHeight
    setProgress(max > 0 ? (el.scrollTop / max) * 100 : 0)
  }

  return (
    <div className="modal open" aria-hidden="false">
      <div className="modal-backdrop" onClick={onClose} />
      <div ref={panelRef} className="modal-panel" role="dialog" aria-modal="true" aria-label="Project detail">
        <div className="modal-progress" style={{ width: progress + '%' }} />
        <button ref={closeRef} type="button" className="modal-close" aria-label="Close" onClick={onClose}><CloseIcon /></button>
        <div className="modal-scroll" onScroll={handleScroll} tabIndex={0} role="region" aria-label={project.title}>
          <div className="modal-body">
            <div className="md-cover" style={project.image ? {} : { background: project.bg }}>
              <div className="winbar"><i /><i /><i /></div>
              {project.featured && <span className="featured">Featured</span>}
              {project.image
                ? <img src={project.image} alt={project.title} loading="lazy" />
                : <span className="glyph">{project.glyph}</span>
              }
            </div>
            <div className="md-content">
              <div className="md-meta">
                <span><b>{project.year}</b></span>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.overview}</p>
              <div className="md-sub">Tech stack</div>
              <div className="md-stack">
                {project.tech.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="md-sub">Highlights</div>
              <ul className="md-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}><CheckIcon /><span>{h}</span></li>
                ))}
              </ul>
              <div className="md-actions">
                <a className="btn btn-primary" href={project.githubUrl} target="_blank" rel="noopener">
                  View Source <GitIcon />
                </a>
                {project.liveUrl && (
                  <a className="btn btn-ghost" href={project.liveUrl} target="_blank" rel="noopener">
                    Live Demo <ExtIcon />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Project Card ---- */
const ProjectCard = ({ project, onOpen }) => {
  const handleTilt = e => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-6px)`
  }
  const resetTilt = e => { e.currentTarget.style.transform = '' }

  return (
    <article
      className="proj-card reveal"
      onClick={onOpen}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
      <div className="proj-cover" style={project.image ? {} : { background: project.bg }}>
        <div className="winbar"><i /><i /><i /></div>
        {project.featured && <span className="featured">Featured</span>}
        {project.image
          ? <img src={project.image} alt={project.title} loading="lazy" />
          : <span className="glyph">{project.glyph}</span>
        }
      </div>
      <div className="proj-body">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="proj-tags">
          {project.tech.slice(0, 4).map(t => <span key={t} className="chip">{t}</span>)}
          {project.tech.length > 4 && <span className="chip">+{project.tech.length - 4}</span>}
        </div>
        <div className="proj-links">
          {/* The click bubbles up to the card's onClick */}
          <button type="button" className="proj-open" aria-label={`View project: ${project.title}`}>
            View project <ArrowIcon />
          </button>
        </div>
      </div>
    </article>
  )
}

/* ---- Section ---- */
const Projects = () => {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">Featured <span className="grad">Projects</span></h2>
          <p className="section-sub">A selection of recent builds — each one a chance to learn something new and solve an interesting problem.</p>
        </div>

        <div className="projects-grid">
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </div>

        <div className="projects-more reveal">
          <a href="https://github.com/Chamara-Dilshan" target="_blank" rel="noopener" className="btn btn-ghost">
            See all on GitHub <ExtIcon />
          </a>
        </div>
      </div>

      {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

export default Projects
