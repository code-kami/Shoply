// src/pages/CategoriesPage.jsx
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import categories from '../backend/models/categories'

export default function CategoriesPage() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleCategoryClick = (categorySlug) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    navigate(`/products?category=${categorySlug}`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover products organized by categories
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div 
            key={category.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
            onClick={() => handleCategoryClick(category.slug)}
          >
            <div className="relative overflow-hidden">
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-md">
                  {category.products.length} products
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-gray-600 mb-4">
                {category.description}
              </p>
              <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                Browse Products
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}