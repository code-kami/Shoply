// src/components/CurrencyContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import { userStorage } from '../utils/userStorage'

const CurrencyContext = createContext(null)

export function useCurrency() {
  return useContext(CurrencyContext)
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD')

  useEffect(() => {
    // Load currency preference on app start
    const savedCurrency = userStorage.getCurrency()
    setCurrency(savedCurrency)
  }, [])

  const updateCurrency = (newCurrency) => {
    setCurrency(newCurrency)
    userStorage.setCurrency(newCurrency)
  }

  const convertPrice = (price) => {
    return userStorage.convertPrice(price, 'USD', currency)
  }

  const formatPrice = (price) => {
    const convertedPrice = convertPrice(price)
    return userStorage.formatPrice(convertedPrice, currency)
  }

  const value = {
    currency,
    updateCurrency,
    convertPrice,
    formatPrice
  }

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  )
}

export default CurrencyContext