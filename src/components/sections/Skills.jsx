import { useState } from 'react'
import { skillCategories, allSkills } from '../../data/skills'

const tabs = [
  { name: 'All', count: allSkills.length },
  ...skillCategories.map(c => ({ name: c.name, count: c.items.length })),
]

const Skills = () => {
  const [active, setActive] = useState('All')

  const items = active === 'All'
    ? allSkills
    : skillCategories.find(c => c.name === active)?.items.map(n => ({ name: n, cat: active })) || []

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Toolbox</span>
          <h2 className="section-title">Skills &amp; <span className="grad">Technologies</span></h2>
          <p className="section-sub">The tools and technologies I reach for most when bringing ideas to life.</p>
        </div>

        <div className="skills-explorer">
          <div className="sk-tabs reveal" role="tablist">
            {tabs.map(t => (
              <button
                key={t.name}
                className={`sk-tab${active === t.name ? ' active' : ''}`}
                role="tab"
                aria-selected={active === t.name}
                onClick={() => setActive(t.name)}
              >
                {t.name}
                <span className="sk-tab-n">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="sk-grid">
            {items.map((s, i) => (
              <div key={s.name + i} className="sk-item reveal" style={{ '--si': i % 12 }}>
                <span className="sk-name">{s.name}</span>
                <span className="sk-cat">{s.cat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
