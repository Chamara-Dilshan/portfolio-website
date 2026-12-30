const ITEMS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Kubernetes']

const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee-track">
      {ITEMS.map(t => <span key={t}>{t}</span>)}
      {ITEMS.map(t => <span key={t + '_2'}>{t}</span>)}
    </div>
  </div>
)

export default Marquee
