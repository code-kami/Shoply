// src/components/Header.jsx
import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from './CartContext'
import { useCurrency } from './CurrencyContext'
import { userStorage } from '../utils/userStorage'
import CurrencySelector from './CurrencySelector'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [profileMenu, setProfileMenu] = useState(false)
  const { items } = useCart()
  const { currency } = useCurrency()
  const navigate = useNavigate()
  const location = useLocation()

  const count = items.reduce((s, it) => s + it.quantity, 0)

  useEffect(() => {
    const userData = userStorage.getUser()
    setUser(userData)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigation = (path) => {
    scrollToTop()
    if (location.pathname !== path) {
      navigate(path)
    }
    setMobileOpen(false)
  }

  const handleAuthNavigation = () => {
    scrollToTop()
    navigate('/auth')
    setMobileOpen(false)
  }

  const handleLogout = () => {
    userStorage.clearUser()
    setUser(null)
    setProfileMenu(false)
    window.location.reload()
  }

  const getInitials = (user) => {
    if (!user) return ''
    const f = user.firstName ? user.firstName[0] : ''
    const l = user.lastName ? user.lastName[0] : ''
    return (f + l).toUpperCase()
  }

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/categories', label: 'Categories' },
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 font-semibold text-lg hover:text-indigo-600 transition-colors"
            onClick={scrollToTop}
          >
            <svg className="w-8 h-8 text-indigo-600" viewBox="0 0 24 24" fill="none">
              <rect width="20" height="14" x="2" y="5" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            Shoply
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`hover:text-gray-900 transition-colors ${
                  location.pathname === item.path ? 'text-indigo-600 font-medium' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {/* Currency Selector - Visible to all users */}
            <div className="hidden md:block">
              <CurrencySelector />
            </div>
            
            {/* User Profile */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileMenu(!profileMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                >
                  {user.profilePicture ? (
                    <img 
                      src={user.profilePicture} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-indigo-600 font-semibold text-sm">
                        {getInitials(user)}
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {user.firstName}
                  </span>
                </button>

                {/* Profile Dropdown */}
                {profileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                    <div className="p-3 border-b">
                      <div className="flex items-center gap-2">
                        {user.profilePicture ? (
                          <img 
                            src={user.profilePicture} 
                            alt="Profile" 
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 font-semibold">
                              {getInitials(user)}
                            </span>
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">
                            {user.firstName} {user.lastName}
                          </div>
                          <div className="text-xs text-gray-500 truncate">{user.email}</div>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors"
                    >
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleAuthNavigation}
                  className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Sign In
                </button>
                <button 
                  onClick={handleAuthNavigation}
                  className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Cart */}
            <button 
              onClick={() => handleNavigation('/cart')}
              className="relative p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <span className="text-lg">🛒</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-md transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t px-4 py-3 space-y-2 bg-white">
            {/* Mobile Currency Selector */}
            <div className="pb-2 border-b">
              <CurrencySelector />
            </div>
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`block w-full text-left py-2 hover:text-indigo-600 transition-colors ${
                  location.pathname === item.path ? 'text-indigo-600 font-medium' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            {!user && (
              <>
                <button onClick={handleAuthNavigation} className="block w-full text-left py-2 hover:text-indigo-600 transition-colors">
                  Sign In
                </button>
                <button onClick={handleAuthNavigation} className="block w-full text-left py-2 hover:text-indigo-600 transition-colors">
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}