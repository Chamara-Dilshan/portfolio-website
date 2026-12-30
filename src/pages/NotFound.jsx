import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="notfound-page">
    <div className="wrap notfound-wrap">
      <div className="notfound-code">404</div>
      <h1 className="notfound-title">Page not found</h1>
      <p className="notfound-sub">The page you're looking for doesn't exist or has been moved.</p>
      <div className="notfound-actions">
        <Link to="/" className="btn btn-primary">Go Home</Link>
        <Link to="/blog" className="btn btn-ghost">Read Blog</Link>
      </div>
    </div>
  </div>
)

export default NotFound
