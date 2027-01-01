import { useEffect } from 'react'

const SITE_NAME = 'Chamara Dilshan'

/* Sets the tab title and meta description for a page, and restores the
   index.html defaults when leaving it. Use noindex for "not found" pages: they are
   served with a 200 status, so search engines would list them otherwise. */
const usePageMeta = (title, description, { noindex = false } = {}) => {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const robots = document.querySelector('meta[name="robots"]')
    const previousTitle = document.title
    const previousDescription = meta?.content
    const previousRobots = robots?.content

    document.title = `${title} | ${SITE_NAME}`
    if (meta && description) meta.content = description
    if (robots && noindex) robots.content = 'noindex'

    return () => {
      document.title = previousTitle
      if (meta) meta.content = previousDescription
      if (robots) robots.content = previousRobots
    }
  }, [title, description, noindex])
}

export default usePageMeta
