import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return <main className="page-shell not-found"><span className="not-found-number">404</span><span className="eyebrow">That page wandered off</span><h1>Let’s get you back to the good stuff.</h1><Link className="button button-accent" to="/">Back to products</Link></main>
}
