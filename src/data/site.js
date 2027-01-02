export const SITE_URL = 'https://chamaradilshan.vercel.app'

export const pageTitle = title => `${title} | Chamara Dilshan`

/* Titles and descriptions for the tab, Google and link previews. vite.config.js puts
   them in the HTML for each page, and usePageMeta updates them while browsing.
   shareDescription is the text in LinkedIn and WhatsApp previews. */
export const HOME = {
  path: '/',
  title: 'Chamara Dilshan | Full-Stack Software Engineer',
  description: 'Chamara Dilshan — Full-Stack Software Engineer from Sri Lanka specialising in React, Next.js, Spring Boot, and cloud-native applications. Open to interesting projects and conversations.',
  shareDescription: 'Full-Stack Software Engineer from Sri Lanka — React, Next.js, Spring Boot, PostgreSQL. Building reliable, scalable software for real-world problems.',
}

export const BLOG = {
  path: '/blog',
  title: pageTitle('Blog'),
  description: 'Thoughts, tutorials, and insights about web development, programming, and technology.',
}

export const postMeta = post => ({
  path: `/blog/${post.slug}`,
  title: pageTitle(post.title),
  description: post.excerpt,
  type: 'article',
})
