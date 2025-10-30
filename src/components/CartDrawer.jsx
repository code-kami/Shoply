// src/components/CartDrawer.jsx
import React, { useState } from 'react'
import { useCart } from './CartContext'
import { useCurrency } from './CurrencyContext'
import { Link, useNavigate } from 'react-router-dom'

export default function CartDrawer({ products }) {
  const [open, setOpen] = useState(false)
  const { items, subtotal, removeItem, updateQty } = useCart()
  const { formatPrice } = useCurrency()
  const navigate = useNavigate()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigation = (path) => {
    setOpen(false)
    scrollToTop()
    navigate(path)
  }

  const handleCheckout = () => {
    setOpen(false)
    scrollToTop()
    navigate('/checkout')
  }

  return (
    <>
      {/* Cart Button - Fixed Position */}
      <button 
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transform hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Open cart"
      >
        <span className="text-lg">🛒</span>
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {items.reduce((total, item) => total + item.quantity, 0)}
          </span>
        )}
      </button>

      {/* Cart Drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => setOpen(false)}
          />
          
          {/* Drawer Content */}
          <div className="absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl flex flex-col transform transition-transform">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
              <h4 className="font-semibold text-lg text-gray-900">Your Shopping Cart</h4>
              <button 
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🛒</span>
                  </div>
                  <p className="text-gray-600 mb-4">Your cart is empty</p>
                  <button
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 items-start p-3 bg-gray-50 rounded-lg">
                      <img 
                        src={item.img} 
                        alt={item.title} 
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-gray-900 text-sm truncate">{item.title}</h5>
                        <p className="text-sm text-indigo-600 font-semibold mt-1">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-gray-300 rounded">
                            <button
                              onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
                              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <span className="text-lg">-</span>
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <span className="text-lg">+</span>
                            </button>
                          </div>
                          
                          {/* Remove Button */}
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                            aria-label="Remove item"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        
                        {/* Item Total */}
                        <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between text-sm">
                          <span className="text-gray-600">Item total:</span>
                          <span className="font-semibold text-gray-900">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-white">
                {/* Order Summary */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span>Included</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-indigo-600">{formatPrice(subtotal)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200 mb-4"
                >
                  Proceed to Checkout
                </button>

                {/* Quick Links */}
                <div className="space-y-2">
                  <button
                    onClick={() => handleNavigation('/products')}
                    className="w-full text-center text-sm text-indigo-600 hover:text-indigo-500 transition-colors py-2"
                  >
                    Continue Shopping
                  </button>
                  
                  <div className="flex justify-between text-xs text-gray-600 pt-2 border-t border-gray-100">
                    <button onClick={() => handleNavigation('/')} className="hover:text-gray-900 transition-colors">
                      Home
                    </button>
                    <button onClick={() => handleNavigation('/products')} className="hover:text-gray-900 transition-colors">
                      Products
                    </button>
                    <button onClick={() => handleNavigation('/categories')} className="hover:text-gray-900 transition-colors">
                      Categories
                    </button>
                    <button onClick={() => handleNavigation('/contact')} className="hover:text-gray-900 transition-colors">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}