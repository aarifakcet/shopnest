import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()
  return (
    <article className="cart-item">
      <img src={item.image} alt="" />
      <div className="cart-item-info"><span className="eyebrow">{item.category}</span><h2>{item.title}</h2><span>${item.price.toFixed(2)} each</span></div>
      <div className="quantity-control" aria-label={`Quantity for ${item.title}`}><button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><strong>{item.quantity}</strong><button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">+</button></div>
      <strong className="item-total">${(item.price * item.quantity).toFixed(2)}</strong>
      <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
    </article>
  )
}
