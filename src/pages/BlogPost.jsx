import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light'
import oneDark from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css'
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx'
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python'
import sql from 'react-syntax-highlighter/dist/esm/languages/prism/sql'
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import { blogPosts } from '../data/blogPosts'
import { pageTitle, postMeta } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

/* Only these languages get coloured code; any other shows as plain text.
   Loading all ~300 made the first blog post slow to open. */
const languages = { bash, css, java, javascript, json, jsx, python, sql, tsx, typescript }
Object.entries(languages).forEach(([name, lang]) => SyntaxHighlighter.registerLanguage(name, lang))

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M11 6l-6 6 6 6"/>
  </svg>
)
const CalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
  </svg>
)
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>
)

const BlogPost = () => {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)
  usePageMeta(post ? postMeta(post) : { title: pageTitle('Post not found'), noindex: true })

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="wrap" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <h1 className="section-title">Post Not Found</h1>
          <p className="section-sub">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
            <ArrowLeftIcon /> Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-post-page">
      <div className="wrap blog-post-wrap">
        <Link to="/blog" className="blog-back reveal">
          <ArrowLeftIcon /> Back to Blog
        </Link>

        <article>
          <header className="blog-post-header reveal">
            <div className="bc-tags">
              {post.tags?.map(tag => <span key={tag} className="chip">{tag}</span>)}
            </div>
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-post-meta">
              <span><CalIcon />{post.date}</span>
              {post.readingTime && <span><ClockIcon />{post.readingTime} min read</span>}
            </div>
          </header>

          <div className="blog-prose reveal">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '')
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="inline-code" {...props}>{children}</code>
                  )
                },
                a({ children, ...props }) {
                  return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <footer className="blog-post-footer reveal">
            <Link to="/blog" className="blog-back">
              <ArrowLeftIcon /> Read more articles
            </Link>
          </footer>
        </article>
      </div>
    </div>
  )
}

export default BlogPost
