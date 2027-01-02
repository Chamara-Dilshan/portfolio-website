import { useEffect } from 'react'
import { HOME } from '../data/site'

/* Sets the tab title and meta description. Every page calls this, so nothing needs
   restoring when leaving one. Use noindex for "not found" pages: they are served with
   a 200 status, so search engines would list them otherwise. */
const usePageMeta = ({ title, description = HOME.description, noindex = false }) => {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', noindex ? 'noindex' : 'index, follow')
  }, [title, description, noindex])
}

export default usePageMeta
