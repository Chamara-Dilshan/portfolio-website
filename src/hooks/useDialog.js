import { useEffect } from 'react'

const FOCUSABLE = 'button:not(:disabled), a[href], input:not([tabindex="-1"]), textarea, [tabindex="0"]'

/* Keyboard and scroll behaviour for a popup: locks the page behind it, moves focus
   to initialFocusRef, keeps Tab inside panelRef, closes on Escape, and returns
   focus to whatever opened it. */
const useDialog = ({ panelRef, initialFocusRef, onClose }) => {
  useEffect(() => {
    document.body.classList.add('modal-open')
    const opener = document.activeElement
    initialFocusRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.classList.remove('modal-open')
      opener?.focus?.({ preventScroll: true })
    }
  }, [initialFocusRef])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panelRef.current) return

      const items = panelRef.current.querySelectorAll(FOCUSABLE)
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
  }, [panelRef, onClose])
}

export default useDialog
