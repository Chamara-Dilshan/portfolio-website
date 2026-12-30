import { blogPosts } from '../data/blogPosts'
import BlogCard from '../components/ui/BlogCard'
import usePageMeta from '../hooks/usePageMeta'

const BlogList = () => {
  usePageMeta('Blog', 'Thoughts, tutorials, and insights about web development, programming, and technology.')

  return (
    <div className="blog-list-page">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Writing</span>
          <h1 className="section-title">My <span className="grad">Blog</span></h1>
          <p className="section-sub">Thoughts, tutorials, and insights about web development, programming, and technology.</p>
        </div>

        {blogPosts.length > 0 ? (
          <div className="blog-grid">
            {blogPosts.map(post => <BlogCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <p className="blog-empty">No posts yet — check back soon!</p>
        )}
      </div>
    </div>
  )
}

export default BlogList
