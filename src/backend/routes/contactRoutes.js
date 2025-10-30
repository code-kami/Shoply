import express from 'express'
import { sendContactForm } from '../backend/controllers/contactController.js'

const router = express.Router()

router.post('/contact', sendContactForm)

export default router