import { useEffect, useMemo, useState } from 'react'
import { getCategories, getProducts } from '../api/storeApi'
import CatalogControls from '../components/CatalogControls'
import ProductCard from '../components/ProductCard'
import { ErrorState, LoadingState } from '../components/StatusMessage'

export default function HomePage() {
  const [products, setProducts] = useState([]); const [categories, setCategories] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [search, setSearch] = useState(''); const [category, setCategory] = useState('all'); const [sort, setSort] = useState('featured')
  const loadProducts = async () => { setLoading(true); setError(''); try { const [productData, categoryData] = await Promise.all([getProducts(), getCategories()]); setProducts(productData); setCategories(categoryData) } catch (caught) { setError(caught.message) } finally { setLoading(false) } }
  // The effect intentionally starts the external API request on the first render.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { loadProducts() }, [])
  const visibleProducts = useMemo(() => { const filtered = products.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()) && (category === 'all' || product.category === category)); return [...filtered].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : a.id - b.id) }, [products, search, category, sort])
  return <main>
    <section className="hero"><div className="hero-copy"><span className="eyebrow">Independent finds / 2026 edit</span><h1>Things worth <em>keeping.</em></h1><p>A considered collection of everyday objects, made for curious people and slow scrolling.</p><div className="hero-actions"><a className="button button-accent" href="#collection">Explore the collection <span>↘</span></a><span className="hero-caption">Scroll to browse <span className="scroll-line" /></span></div></div><div className="hero-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><span className="orbit-label">SHOP<br /><strong>THE<br />EDIT</strong></span><span className="orbit-star">✦</span></div></section>
    <section className="stats-strip"><div><strong>{products.length || '—'}</strong><span>Objects selected</span></div><div><strong>{categories.length || '—'}</strong><span>Collections</span></div><div><strong>24/7</strong><span>Good taste, on demand</span></div></section>
    <section className="catalog-section" id="collection"><div className="section-heading"><div><span className="eyebrow">01 / Shop the collection</span><h2>Make room for good things <span className="count">{products.length || ''}</span></h2></div><p>Search, filter, and sort the full catalog.</p></div>
      <div className="category-pills"><button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>All pieces</button>{categories.map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <CatalogControls {...{ search, setSearch, category, setCategory, sort, setSort, categories }} />
      {loading ? <LoadingState /> : error ? <ErrorState message={error} onRetry={loadProducts} /> : visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="status-card">No products match those filters. Try a broader search.</div>}
    </section>
  </main>
}
