import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { cart, grandTotal, itemCount } = useCart()
  if (!cart.length) return <main className="page-shell empty-cart"><span className="empty-icon">○</span><span className="eyebrow">Your bag is waiting</span><h1>Nothing here yet.</h1><p>Add a few favorites and they’ll show up in your cart.</p><Link className="button button-accent" to="/">Continue shopping</Link></main>
  return <main className="page-shell"><div className="section-heading cart-heading"><div><span className="eyebrow">Ready when you are</span><h1>Your cart <span className="count">{itemCount}</span></h1></div><Link className="back-link" to="/">← Continue shopping</Link></div><div className="cart-layout"><div className="cart-list">{cart.map((item) => <CartItem key={item.id} item={item} />)}</div><aside className="summary-card"><span className="eyebrow">Order summary</span><div><span>Items</span><strong>{itemCount}</strong></div><div><span>Shipping</span><strong>Free</strong></div><div className="summary-total"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div><button className="button button-dark full-width" onClick={() => alert('Checkout is outside the scope of this storefront project.')}>Proceed to checkout</button></aside></div></main>
}
