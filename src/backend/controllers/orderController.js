import { validationResult } from 'express-validator'
import Order from '../models/Order.js'
import { sendOrderConfirmation } from '../components/email.js'

export const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() })
    }

    const { name, email, items, subtotal } = req.body

    // Save order to MongoDB
    const order = await Order.create({
      name,
      email,
      items,
      subtotal
    })

    console.log('✅ Order saved to database:', order._id)

    // Send order confirmation email
    const emailSent = await sendOrderConfirmation({ name, email, items, subtotal })

    res.status(200).json({
      message: 'Order processed successfully',
      orderId: order._id,
      emailSent: emailSent
    })

  } catch (error) {
    console.error('❌ Checkout error:', error)
    // Log the full error stack for debugging
    console.error('Stack:', error.stack)
    res.status(500).json({
      error: 'Failed to process order',
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
  }
}