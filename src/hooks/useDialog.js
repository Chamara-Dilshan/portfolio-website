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
    let goingBack = false

    const focusEdge = last => {
      const items = panelRef.current.querySelectorAll(FOCUSABLE)
      items[last ? items.length - 1 : 0].focus()
    }

    const onKey = e => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panelRef.current) return
      goingBack = e.shiftKey

      const items = panelRef.current.querySelectorAll(FOCUSABLE)
      const edge = items[goingBack ? 0 : items.length - 1]
      if (document.activeElement === edge || !panelRef.current.contains(document.activeElement)) {
        e.preventDefault()
        focusEdge(goingBack)
      }
    }

    // Safari skips links when tabbing, so focus can leave without reaching the last item
    const onFocusIn = e => {
      if (panelRef.current && !panelRef.current.contains(e.target)) focusEdge(goingBack)
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [panelRef, onClose])
}

export default useDialog
