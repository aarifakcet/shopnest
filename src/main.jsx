/* eslint-disable react-refresh/only-export-components */
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { CartProvider } from './context/CartContext'
import HomePage from './pages/HomePage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'
import './styles.css'

function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('shopnest-theme') === 'dark')
  useEffect(() => { document.documentElement.dataset.theme = isDark ? 'dark' : 'light'; localStorage.setItem('shopnest-theme', isDark ? 'dark' : 'light') }, [isDark])
  return <CartProvider><Navbar isDark={isDark} toggleTheme={() => setIsDark((value) => !value)} /><Routes><Route path="/" element={<HomePage />} /><Route path="/product/:id" element={<ProductDetailsPage />} /><Route path="/cart" element={<CartPage />} /><Route path="*" element={<NotFoundPage />} /></Routes><footer className="site-footer"><span><strong>ShopNest</strong> <span className="footer-dot">●</span> Find your next favorite.</span><span>Built with React & Fake Store API</span></footer></CartProvider>
}

createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>)
