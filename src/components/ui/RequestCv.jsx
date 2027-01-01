import { useEffect, useRef } from 'react'
import useDialog from '../../hooks/useDialog'
import useMailForm from '../../hooks/useMailForm'
import { FormError, TrapField } from './MailFormParts'

const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>
  </svg>
)
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
)

export const RequestCvButton = ({ onClick }) => (
  <button type="button" className="btn btn-ghost" aria-haspopup="dialog" onClick={onClick}>
    Request CV <DocIcon />
  </button>
)

export const RequestCvModal = ({ onClose }) => {
  const panelRef = useRef(null)
  const nameRef = useRef(null)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const { status, errMsg, handleSubmit } = useMailForm('cv')
  useDialog({ panelRef, initialFocusRef: nameRef, onClose })

  // The form is replaced by the thank-you text, so focus needs a new home
  useEffect(() => {
    if (status === 'ok') doneRef.current?.focus()
  }, [status])

  // A stray click outside shouldn't throw away what someone has typed
  const handleBackdrop = () => {
    const typed = formRef.current && [...new FormData(formRef.current).values()].some(v => v.trim())
    if (!typed) onClose()
  }

  return (
    <div className="modal open">
      <div className="modal-backdrop" onClick={handleBackdrop} />
      <div ref={panelRef} className="modal-panel cv-panel" role="dialog" aria-modal="true" aria-labelledby="cv-title">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}><CloseIcon /></button>
        <div className="modal-scroll cv-body">
          {status === 'ok' ? (
            <div role="status">
              <h3 id="cv-title">Request sent</h3>
              <p>Thanks! I'll review your request and reply by email.</p>
              <button ref={doneRef} type="button" className="btn btn-primary" onClick={onClose}>Done</button>
            </div>
          ) : (
            <>
              <h3 id="cv-title">Request my CV</h3>
              <p>Tell me who you are and I'll reply by email.</p>
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="cv-name">Name</label>
                  <input ref={nameRef} id="cv-name" name="name" type="text" placeholder="Your name" maxLength={100} autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="cv-email">Work email</label>
                  <input id="cv-email" name="email" type="email" placeholder="you@company.com" maxLength={254} autoComplete="email" required />
                </div>
                <div className="field">
                  <label htmlFor="cv-company">Company</label>
                  <input id="cv-company" name="company" type="text" placeholder="Company name" maxLength={100} autoComplete="organization" required />
                </div>
                <div className="field">
                  <label htmlFor="cv-msg">Message (optional)</label>
                  <textarea id="cv-msg" name="message" placeholder="The role, or anything else I should know" maxLength={5000} />
                </div>
                <TrapField id="cv-website" />
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Request'}
                </button>
                {status === 'error' && <FormError>{errMsg}</FormError>}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
