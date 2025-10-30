// src/components/CurrencySelector.jsx
import React from 'react'
import { useCurrency } from './CurrencyContext'

const CurrencySelector = ({ className = '' }) => {
  const { currency, updateCurrency } = useCurrency()

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' }
  ]

  const handleCurrencyChange = (e) => {
    updateCurrency(e.target.value)
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-sm text-gray-600 hidden sm:block">Currency:</span>
      <select
        value={currency}
        onChange={handleCurrencyChange}
        className="text-sm border border-gray-300 rounded-md px-2 py-1 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
      >
        {currencies.map((curr) => (
          <option key={curr.code} value={curr.code}>
            {curr.symbol} {curr.code} - {curr.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CurrencySelector