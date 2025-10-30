// src/App.jsx (updated)
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import products from './backend/models/products'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProductsPage from './pages/ProductsPage'
import CategoriesPage from './pages/CategoriesPage'
import ShoplyPage from './pages/ShoplyPage'
import { CartProvider } from './components/CartContext'
import { CurrencyProvider } from './components/CurrencyContext' // Add this
import CartPage from './pages/CartPage'
import Checkout from './components/Checkout'
import AuthPage from './pages/AuthPage'

export default function App(){
  return (
    <BrowserRouter>
      <CurrencyProvider> {/* Wrap with CurrencyProvider */}
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/shoply" element={<ShoplyPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/auth" element={<AuthPage />} />
              </Routes>
            </main>
            <CartDrawer products={products} />
            <Footer />
          </div>
        </CartProvider>
      </CurrencyProvider>
    </BrowserRouter>
  )
}