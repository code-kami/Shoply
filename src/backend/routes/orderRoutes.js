import express from 'express'
import { body } from 'express-validator'
import { createOrder } from '../backend/controllers/orderController.js'

const router = express.Router()

router.post('/checkout',
  [
    body('name').isString().trim().notEmpty(),
    body('email').isEmail().normalizeEmail(),
    body('items').isArray({ min: 1 }),
    body('subtotal').isNumeric()
  ],
  createOrder
)

export default router