// src/components/ProductDetail.jsx
import React, { useState } from 'react'
import { useCart } from './CartContext'
import { useCurrency } from './CurrencyContext'

const ProductDetail = ({ product }) => {
  const { addItem } = useCart()
  const { formatPrice } = useCurrency()
  const [isAdding, setIsAdding] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    setIsAdding(true)
    for (let i = 0; i < quantity; i++) {
      addItem(product.id)
    }
    setTimeout(() => setIsAdding(false), 800)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Product Images */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-gray-50">
            <img 
              src={product.img} 
              alt={product.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm">-</span>
                </button>
                <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm">+</span>
                </button>
              </div>
              
              {/* Compact Add to Cart Button */}
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`
                  flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300
                  relative overflow-hidden group/btn min-w-[120px]
                  ${isAdding 
                    ? 'bg-green-500 text-white scale-95' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }
                  hover:scale-105 active:scale-95
                  disabled:opacity-50 disabled:cursor-not-allowed
                  border border-transparent hover:border-white/20
                `}
              >
                <span className={`relative z-10 flex items-center justify-center gap-2 ${
                  isAdding ? 'scale-110' : ''
                }`}>
                  {isAdding ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Added!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add to Cart
                    </>
                  )}
                </span>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -left-full group-hover/btn:left-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-600" />
              </button>
            </div>
            
            {/* Total Price */}
            <div className="text-sm text-gray-600 text-center">
              Total: <span className="font-semibold text-indigo-600">{formatPrice(product.price * quantity)}</span>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              In Stock
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <svg className="w-3 h-3 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Free Shipping
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <svg className="w-3 h-3 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              30-Day Returns
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <svg className="w-3 h-3 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Secure
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail