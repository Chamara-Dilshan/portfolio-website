const journey = [
  {
    when: 'Foundation',
    title: 'BSc (Hons) in Information Technology',
    org: 'University of Moratuwa · Sri Lanka',
    desc: 'Built a strong foundation in software engineering, data structures, databases, and systems design — the groundwork for everything I build today.',
    tags: [],
  },
  {
    when: 'Full-Stack Engineering',
    title: 'Shipping Real-World Web Apps',
    org: '8+ projects across multiple domains',
    desc: 'Designed and delivered end-to-end products — e-commerce marketplaces, booking platforms, and POS systems — with clean architecture and a focus on performance and usability.',
    tags: ['React', 'Next.js', 'Spring Boot', 'Node.js', 'PostgreSQL'],
  },
  {
    when: 'AI & Automation',
    title: 'Building Intelligent Tools',
    org: 'Applied AI & process automation',
    desc: 'Created AI-powered products: a plant-disease recognition system, an Etsy reply assistant, and multi-tenant WhatsApp support automation that saves businesses real time.',
    tags: ['Python', 'TensorFlow', 'OpenAI API', 'Automation'],
  },
  {
    when: 'Available Now',
    title: 'Open to New Opportunities',
    org: 'Full-time roles & freelance projects',
    desc: "I'm currently available for new challenges. If you're looking for a dependable engineer to help build something great, let's talk.",
    tags: [],
  },
]

const Journey = () => (
  <section id="journey" className="section">
    <div className="wrap">
      <div className="section-head center reveal">
        <span className="eyebrow">My path</span>
        <h2 className="section-title">The <span className="grad">Journey</span></h2>
        <p className="section-sub">From a strong academic foundation to shipping real products — here's how I got here, and where I'm headed.</p>
      </div>

      <div className="timeline">
        {journey.map((item, i) => (
          <div key={i} className="tl-item reveal">
            <span className="tl-dot" />
            <div className="tl-when">{item.when}</div>
            <h3>{item.title}</h3>
            <div className="tl-org">{item.org}</div>
            <p>{item.desc}</p>
            {item.tags.length > 0 && (
              <div className="tl-tags">
                {item.tags.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Journey
