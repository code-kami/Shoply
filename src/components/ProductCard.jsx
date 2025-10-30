// src/components/ProductCard.jsx
import React, { useState } from 'react'
import { useCart } from './CartContext'
import { useCurrency } from './CurrencyContext'

const ProductCard = ({ product }) => {
  const { addItem } = useCart()
  const { formatPrice } = useCurrency()
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    addItem(product.id)
    setTimeout(() => setIsAdding(false), 800)
  }

  return (
    <article 
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group border border-gray-100 overflow-hidden flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container - Optimized Dimensions */}
      <div className="relative bg-gray-50 overflow-hidden aspect-[4/3]">
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Product Image */}
        <img 
          src={product.img} 
          alt={product.title}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        
        {/* Quick Add FAB */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`
            absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center
            transition-all duration-200 transform
            ${isAdding 
              ? 'bg-green-500 scale-100 shadow-md' 
              : 'bg-white/95 backdrop-blur-sm hover:bg-white shadow-sm'
            }
            ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          aria-label="Quick add to cart"
        >
          {isAdding ? (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-3 h-3 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          )}
        </button>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      {/* Product Info - Takes remaining space */}
      <div className="p-3 flex-1 flex flex-col">
        <h4 className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors line-clamp-2 text-sm leading-tight mb-2 flex-1">
          {product.title}
        </h4>
        
        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div className="flex flex-col min-w-0">
            <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 truncate">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          {/* Compact Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`
              relative px-3 py-1.5 rounded-md font-medium text-xs transition-all duration-300 ease-out
              overflow-hidden group/btn min-w-[70px] flex-shrink-0
              ${isAdding 
                ? 'bg-green-500 text-white scale-95' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }
              hover:scale-105 active:scale-95
              disabled:opacity-50 disabled:cursor-not-allowed
              border border-transparent hover:border-white/20
            `}
          >
            <span className={`relative z-10 flex items-center justify-center gap-1 ${
              isAdding ? 'scale-110' : ''
            }`}>
              {isAdding ? (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Added</span>
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add</span>
                </>
              )}
            </span>
            
            {/* Shine Effect */}
            <div className="absolute inset-0 -left-full group-hover/btn:left-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-600" />
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            In Stock
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Free Ship
          </span>
        </div>
      </div>
    </article>
  )
}

export default ProductCard