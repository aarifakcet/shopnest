import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar({ isDark, toggleTheme }) {
  const { itemCount } = useCart()
  return (
    <header className="site-header">
      <Link className="brand" to="/"><span className="brand-mark">S</span><span>Shop<span className="brand-dot">.</span>Nest</span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Discover</NavLink>
        <NavLink className="cart-link" to="/cart"><span className="cart-bag-icon">▱</span> Cart <span className="cart-badge">{itemCount}</span></NavLink>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>{isDark ? '☼' : '◐'}</button>
      </nav>
    </header>
  )
}
