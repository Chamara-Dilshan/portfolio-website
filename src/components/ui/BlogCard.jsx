import { Link } from 'react-router-dom'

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
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
)

const BlogCard = ({ post }) => {
  const { slug, title, date, excerpt, tags, readingTime } = post

  return (
    <Link to={`/blog/${slug}`} className="blog-card reveal">
      <div className="bc-tags">
        {tags?.slice(0, 3).map(tag => (
          <span key={tag} className="chip">{tag}</span>
        ))}
      </div>
      <h3 className="bc-title">{title}</h3>
      <p className="bc-excerpt">{excerpt}</p>
      <div className="bc-footer">
        <div className="bc-meta">
          <span><CalIcon />{date}</span>
          {readingTime && <span><ClockIcon />{readingTime} min read</span>}
        </div>
        <span className="bc-read">Read <ArrowIcon /></span>
      </div>
    </Link>
  )
}

export default BlogCard
