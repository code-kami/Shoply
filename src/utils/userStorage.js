// src/utils/userStorage.js
const STORAGE_KEYS = {
  USER: 'shoply_user',
  ORDERS: 'shoply_orders',
  USERS: 'shoply_users',
  CONTACT_MESSAGES: 'shoply_contact_messages',
  SETTINGS: 'shoply_settings'
}

export const userStorage = {
  saveUser: (userData) => {
    try {
      const userToSave = {
        ...userData,
        signedUpAt: new Date().toISOString()
      }
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userToSave))
      
      const allUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
      const existingUserIndex = allUsers.findIndex(u => u.email === userData.email)
      
      if (existingUserIndex >= 0) {
        allUsers[existingUserIndex] = userToSave
      } else {
        allUsers.push(userToSave)
      }
      
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(allUsers))
      return true
    } catch (error) {
      console.error('Error saving user:', error)
      return false
    }
  },

  getUser: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Error getting user:', error)
      return null
    }
  },

  signIn: (email, password) => {
    try {
      const allUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
      const user = allUsers.find(u => u.email === email && u.password === password)
      
      if (user) {
        const { password: _, ...userWithoutPassword } = user
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userWithoutPassword))
        return userWithoutPassword
      }
      return null
    } catch (error) {
      console.error('Error signing in:', error)
      return null
    }
  },

  checkEmailExists: (email) => {
    try {
      const allUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
      return allUsers.some(u => u.email === email)
    } catch (error) {
      console.error('Error checking email:', error)
      return false
    }
  },

  saveOrder: (orderData) => {
    try {
      const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]')
      orders.push({
        ...orderData,
        orderDate: new Date().toISOString()
      })
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
      return true
    } catch (error) {
      console.error('Error saving order:', error)
      return false
    }
  },

  getOrders: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]')
    } catch (error) {
      console.error('Error getting orders:', error)
      return []
    }
  },

  saveContactSubmission: (contactData) => {
    try {
      const messages = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES) || '[]')
      const newMessage = {
        ...contactData,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        status: 'sent'
      }
      messages.push(newMessage)
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(messages))
      return true
    } catch (error) {
      console.error('Error saving contact message:', error)
      return false
    }
  },

  getContactMessages: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES) || '[]')
    } catch (error) {
      console.error('Error getting contact messages:', error)
      return []
    }
  },

  clearUser: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER)
      return true
    } catch (error) {
      console.error('Error clearing user:', error)
      return false
    }
  },
  // Currency settings
  getCurrency: () => {
    try {
      const settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}')
      return settings.currency || 'USD'
    } catch (error) {
      console.error('Error getting currency:', error)
      return 'USD'
    }
  },

  setCurrency: (currency) => {
    try {
      const settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}')
      settings.currency = currency
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
      return true
    } catch (error) {
      console.error('Error setting currency:', error)
      return false
    }
  },

  // Exchange rates (you can update these periodically)
  getExchangeRates: () => ({
    USD: 1,
    NGN: 1500 // Example rate: 1 USD = 1500 NGN
  }),

  convertPrice: (price, fromCurrency = 'USD', toCurrency = 'USD') => {
    const rates = userStorage.getExchangeRates()
    const amountInUSD = price / rates[fromCurrency]
    return Math.round(amountInUSD * rates[toCurrency])
  },

  formatPrice: (price, currency = 'USD') => {
    const formats = {
      USD: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
      NGN: new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })
    }
    return formats[currency]?.format(price) || `$${price.toFixed(2)}`
  }
}

export default userStorage