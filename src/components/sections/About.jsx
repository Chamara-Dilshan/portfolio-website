const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2z"/>
  </svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.3 18.3v-7H6v7h2.3zM7.1 10.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6zM18 18.3v-3.8c0-2-.4-3.6-2.8-3.6-1.1 0-1.9.6-2.2 1.2h-.1v-1H10.7v7H13v-3.5c0-.9.2-1.8 1.3-1.8s1.4 1.1 1.4 1.9v3.4H18z"/>
  </svg>
)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/>
  </svg>
)
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
  </svg>
)
const PersonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
)

const About = () => (
  <section id="about" className="section">
    <div className="wrap about-grid">
      <div className="about-photo reveal">
        <span className="deco" />
        <div className="about-photo-inner">
          <img src="/profile.jpeg" alt="Chamara Dilshan" onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
          <div className="photo-placeholder" style={{ display: 'none' }}>
            <PersonIcon />
            <span>Chamara Dilshan</span>
          </div>
        </div>
        <div className="badge">
          <span className="num">8+</span>
          <span className="lbl">Projects<br />shipped</span>
        </div>
      </div>

      <div className="about-copy">
        <span className="eyebrow reveal">About me</span>
        <h2 className="reveal">Engineering clarity<br />out of complexity.</h2>
        <p className="reveal">Hi! I'm Chamara — a <strong>software engineer</strong> with a BSc (Hons) in Information Technology from the University of Moratuwa.</p>
        <p className="reveal">I design and develop reliable, scalable software while providing IT solutions and technical guidance that help businesses and individuals solve real-world problems.</p>
        <p className="reveal">My approach emphasizes <strong>clean architecture, performance, and usability</strong> — every solution practical, maintainable, and aligned with real business needs.</p>

        <div className="about-stats reveal">
          <div className="stat">
            <div className="n">8<span className="accent-text">+</span></div>
            <div className="l">Projects</div>
          </div>
          <div className="stat">
            <div className="n">BSc <span className="accent-text">(Hons)</span></div>
            <div className="l">IT · Moratuwa</div>
          </div>
          <div className="stat">
            <div className="n">Sri <span className="accent-text">Lanka</span></div>
            <div className="l">Based &amp; remote</div>
          </div>
        </div>

        <div className="socials reveal">
          <a href="https://github.com/Chamara-Dilshan" target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
          <a href="https://linkedin.com/in/chamara-dilshan" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href="https://www.facebook.com/share/1C1gKPEYxx/?mibextid=wwXIfr" target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
          <a href="mailto:chamaradilshan.dev@gmail.com" aria-label="Email"><EmailIcon /></a>
        </div>
      </div>
    </div>
  </section>
)

export default About
