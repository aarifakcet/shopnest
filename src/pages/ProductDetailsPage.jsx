import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/storeApi'
import { useCart } from '../context/CartContext'
import { ErrorState, LoadingState } from '../components/StatusMessage'

export default function ProductDetailsPage() {
  const { id } = useParams(); const { addToCart } = useCart(); const [product, setProduct] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  const loadProduct = async () => { setLoading(true); setError(''); try { setProduct(await getProduct(id)) } catch (caught) { setError(caught.message) } finally { setLoading(false) } }
  // The effect intentionally starts the external API request whenever the route id changes.
  // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/exhaustive-deps
  useEffect(() => { loadProduct() }, [id])
  if (loading) return <main className="page-shell"><LoadingState label="Loading product details…" /></main>
  if (error) return <main className="page-shell"><ErrorState message={error} onRetry={loadProduct} /></main>
  return <main className="page-shell"><Link className="back-link" to="/">← Back to products</Link><section className="detail-layout"><div className="detail-image-wrap"><img src={product.image} alt={product.title} /></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div><p className="detail-description">{product.description}</p><div className="detail-buy"><strong>${product.price.toFixed(2)}</strong><button className="button button-accent" onClick={() => addToCart(product)}>Add to cart</button></div></div></section></main>
}
