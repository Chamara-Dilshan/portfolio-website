import { useEffect } from 'react'
import { EMAIL } from '../../data/contact'
import useMailForm from '../../hooks/useMailForm'
import { FormError, TrapField } from '../ui/MailFormParts'
import { RequestCvButton } from '../ui/RequestCv'

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>
  </svg>
)
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)
const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>
  </svg>
)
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

const Contact = ({ onRequestCv }) => {
  const { status, setStatus, errMsg, handleSubmit } = useMailForm('message')

  useEffect(() => {
    if (status !== 'ok') return
    const t = setTimeout(() => setStatus('idle'), 7000)
    return () => clearTimeout(t)
  }, [status, setStatus])

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Say hello</span>
          <h2 className="section-title">Get In <span className="grad">Touch</span></h2>
          <p className="section-sub">Have a project in mind or want to collaborate? I'm always open to discussing new opportunities.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Let's talk</h3>
            <div className="contact-item">
              <span className="ico a"><EmailIcon /></span>
              <div>
                <div className="lbl">Email</div>
                <a className="val" href={`mailto:${EMAIL}`}>chamaradilshan.dev@<wbr />gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="ico b"><PinIcon /></span>
              <div>
                <div className="lbl">Location</div>
                <div className="val">Sri Lanka</div>
              </div>
            </div>
            <div className="contact-note">
              I'm currently available for freelance work and full-time opportunities. If you have a project that needs a creative, dependable engineer — I'd love to hear about it.
            </div>
            <div className="contact-cv">
              <span>Hiring? I'm happy to share my CV.</span>
              <RequestCvButton onClick={onRequestCv} />
            </div>
            <div className="socials reveal" style={{ marginTop: '24px' }}>
              <a href="https://github.com/Chamara-Dilshan" target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
              <a href="https://linkedin.com/in/chamara-dilshan" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><EmailIcon /></a>
            </div>
          </div>

          <form className="form-card reveal" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" type="text" placeholder="Your name" maxLength={100} autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" placeholder="your@email.com" maxLength={254} autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="cf-msg">Message</label>
              <textarea id="cf-msg" name="message" placeholder="Tell me about your project…" maxLength={5000} required />
            </div>
            <TrapField id="cf-website" />
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : <><span>Send Message</span> <SendIcon /></>}
            </button>
            {status === 'ok' && (
              <div className="form-msg show" role="status">✓ Message sent! I'll get back to you soon.</div>
            )}
            {status === 'error' && <FormError>{errMsg}</FormError>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
