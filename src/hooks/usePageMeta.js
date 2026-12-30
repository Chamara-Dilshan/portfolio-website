import { useEffect } from 'react'

const SITE_NAME = 'Chamara Dilshan'

/* Sets the tab title and meta description for a page, and restores the
   index.html defaults when leaving it. */
const usePageMeta = (title, description) => {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const previousTitle = document.title
    const previousDescription = meta?.content

    document.title = `${title} | ${SITE_NAME}`
    if (meta && description) meta.content = description

    return () => {
      document.title = previousTitle
      if (meta) meta.content = previousDescription
    }
  }, [title, description])
}

export default usePageMeta
