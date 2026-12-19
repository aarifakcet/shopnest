import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()
  return <article className="product-card"><div className="card-index">{String(index + 1).padStart(2, '0')}</div><Link className="product-image-wrap" to={`/product/${product.id}`} aria-label={`View ${product.title}`}><img src={product.image} alt={product.title} className="product-image" /><span className="view-chip">View piece ↗</span></Link><div className="product-card-content"><span className="eyebrow">{product.category}</span><Link to={`/product/${product.id}`}><h2>{product.title}</h2></Link><div className="product-meta"><strong>${product.price.toFixed(2)}</strong><span className="rating-stars">★★★★★ <small>{product.rating?.rate ?? '—'}</small></span></div><button className="button button-accent full-width" onClick={() => addToCart(product)}>Add to bag <span>+</span></button></div></article>
}
