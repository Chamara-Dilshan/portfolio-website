import { services } from '../../data/services'

const ICONS = {
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>
    </svg>
  ),
  bulb: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>
    </svg>
  ),
  flow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/>
      <path d="M6 9v3a2 2 0 0 0 2 2h4M18 15v-1a2 2 0 0 0-2-2h-1"/>
    </svg>
  ),
  case: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    </svg>
  ),
}

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="m20 6-11 11-5-5"/>
  </svg>
)

const ServiceCard = ({ service, index }) => {
  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <article className="svc-card reveal" onPointerMove={handleMove}>
      <span className="svc-num">0{index + 1}</span>
      <div className="svc-ico">{ICONS[service.ico]}</div>
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
      <ul className="svc-list">
        {service.items.map(item => (
          <li key={item}><CheckIcon />{item}</li>
        ))}
      </ul>
    </article>
  )
}

const Services = () => (
  <section id="services" className="section">
    <div className="wrap">
      <div className="section-head center reveal">
        <span className="eyebrow">What I do</span>
        <h2 className="section-title">Professional <span className="grad">Services</span></h2>
        <p className="section-sub">Practical, reliable IT services focused on delivering real value to businesses and individuals.</p>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <ServiceCard key={s.id} service={s} index={i} />
        ))}
      </div>
    </div>
  </section>
)

export default Services
