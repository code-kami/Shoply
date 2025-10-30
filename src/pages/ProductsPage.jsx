// src/pages/ProductsPage.jsx
import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import products from '../backend/models/products'
import categories from '../backend/models/categories'

export default function ProductsPage(){
  const [searchParams] = useSearchParams()
  const categorySlug = searchParams.get('category')
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    if (categorySlug && categorySlug !== 'all') {
      const category = categories.find(cat => cat.slug === categorySlug)
      if (category) {
        const categoryProducts = products.filter(product => 
          category.products.includes(product.id)
        )
        setFilteredProducts(categoryProducts)
        setActiveCategory(categorySlug)
      }
    } else {
      setFilteredProducts(products)
      setActiveCategory('all')
    }
  }, [categorySlug])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {activeCategory === 'all' ? 'All Products' : `Products in ${categories.find(cat => cat.slug === activeCategory)?.name}`}
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover our complete collection of handpicked products, carefully curated for quality and style.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category:</h3>
        <div className="flex flex-wrap gap-2">
          <Link 
            to="/products" 
            className={`px-4 py-2 rounded-full transition-all ${
              activeCategory === 'all' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={scrollToTop}
          >
            All Products
          </Link>
          {categories.filter(cat => cat.slug !== 'all').map(category => (
            <Link 
              key={category.id}
              to={`/products?category=${category.slug}`}
              className={`px-4 py-2 rounded-full transition-all ${
                activeCategory === category.slug 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={scrollToTop}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Products Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ProductGrid products={filteredProducts} />

      {/* Back to Categories */}
      <div className="mt-12 text-center">
        <Link 
          to="/categories" 
          className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          onClick={scrollToTop}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Categories
        </Link>
      </div>
    </div>
  )
}