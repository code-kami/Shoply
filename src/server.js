import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { join } from 'path'
import { fileURLToPath } from 'url'
import connectDB from './backend/models/db.js'
import orderRoutes from './backend/routes/orderRoutes.js'
import userRoutes from './backend/routes/userRoutes.js'
import contactRoutes from './backend/routes/contactRoutes.js'
import User from './backend/models/User.js'
import Product from './backend/models/Product.js'
import Category from './backend/models/Category.js'
import session from 'express-session'

dotenv.config()

// Initialize express
const app = express()

// Get directory name (ESM equivalent of __dirname)
const __filename = fileURLToPath(import.meta.url)
const __dirname = join(__filename, '..')

// View engine setup
app.set('view engine', 'ejs')
app.set('views', join(__dirname, 'views'))

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(join(__dirname, 'public')))

// Add session middleware (before routes)
app.use(session({
  secret: process.env.SESSION_SECRET || 'shoply_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // set to true if using HTTPS
}))

// Connect to MongoDB
connectDB()

// API Routes
app.use('/api', orderRoutes)
app.use('/users', userRoutes)
app.use('/api', contactRoutes)

// Store user info in session after signup
import { createUser } from './backend/controllers/userController.js'
app.post('/users/signup', async (req, res, next) => {
  try {
    // Call the original createUser controller
    await createUser(req, {
      status: (code) => ({
        json: (data) => {
          // If signup is successful, store user info in session
          if (code === 201 && data && data.user) {
            req.session.user = data.user
          }
          res.status(code).json(data)
        }
      }),
      json: (data) => {
        // If signup is successful, store user info in session
        if (data && data.user) {
          req.session.user = data.user
        }
        res.json(data)
      }
    })
  } catch (err) {
    next(err)
  }
})

// View Routes
app.get('/', async (req, res) => {
  try {
    const products = await Product.find().limit(8) // Get featured products
    const categories = await Category.find()
    res.render('index', {
      title: 'Welcome to Shoply',
      featuredProducts: products,
      categories: categories,
      user: req.user
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).render('error', { error: 'Failed to load homepage' })
  }
})

// Auth Routes
app.get('/auth/signin', (req, res) => {
  res.render('signin', { title: 'Sign In', error: null })
})

app.get('/auth/signup', (req, res) => {
  res.render('signup', { title: 'Sign Up', error: null })
})

// Product Routes
app.get('/products', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = 12
    const skip = (page - 1) * limit

    const products = await Product.find()
      .skip(skip)
      .limit(limit)
    
    const total = await Product.countDocuments()
    const categories = await Category.find()

    res.render('allProducts', {
      title: 'All Products',
      products,
      categories,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      user: req.user
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).render('error', { error: 'Failed to load products' })
  }
})

app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).render('error', { error: 'Product not found' })
    }

    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(4)

    res.render('productPage', {
      title: product.title,
      product,
      relatedProducts,
      user: req.user
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).render('error', { error: 'Failed to load product' })
  }
})

// Admin Routes
app.get('/admin/users', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = 10
    const skip = (page - 1) * limit

    const users = await User.find()
      .skip(skip)
      .limit(limit)
      .sort('-createdAt')
    
    const total = await User.countDocuments()

    res.render('allUsers', {
      title: 'Manage Users',
      users,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalUsers: total,
      startIndex: skip,
      endIndex: Math.min(skip + users.length, total),
      user: req.user
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).render('error', { error: 'Failed to load users' })
  }
})

app.get('/admin/users/:id/edit', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).render('error', { error: 'User not found' })
    }

    res.render('editUser', {
      title: 'Edit User',
      user,
      error: null
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).render('error', { error: 'Failed to load user' })
  }
})

// Error handling
app.use((req, res) => {
  res.status(404).render('error', { error: 'Page not found' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).render('error', { error: 'Something broke!' })
})

// Start Server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📧 Email configured: ${process.env.EMAIL_USER ? 'Yes' : 'No (using test mode)'}`)
})

export default app