import nodemailer from 'nodemailer'

// Create email transporter
const createTransporter = () => {
  // For Gmail - you need to generate an App Password
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true, // Use SSL
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        // Do not fail on invalid certificates
        rejectUnauthorized: false
      }
    })
  } else {
    // Fallback for development - logs emails to console
    console.warn('⚠️  Email credentials not set. Using JSON transport to log emails...')
    return nodemailer.createTransport({
      jsonTransport: true // Will log email data instead of sending
    })
  }
}

// Initialize transporter
let transporter = createTransporter()

// Verify transporter on startup
if (!transporter.options.jsonTransport) {
  console.log('📧 Verifying email configuration...')
  transporter.verify((error, success) => {
    if (error) {
      console.error('❌ Email transporter error:', error.message)
      console.log('⚠️  Email will be logged to console instead of sent')
      // Switch to JSON transport as fallback
      transporter = nodemailer.createTransport({ jsonTransport: true })
    } else {
      console.log('✅ Email server is ready to send messages')
    }
  })
} else {
  console.log('📧 Email in development mode - messages will be logged to console')
}

export const sendOrderConfirmation = async (orderData) => {
  const { name, email, items, subtotal } = orderData

  const emailTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4f46e5; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9fafb; }
        .order-item { background: white; padding: 15px; margin: 10px 0; border-radius: 8px; }
        .total { font-size: 1.2em; font-weight: bold; color: #4f46e5; }
        .footer { text-align: center; padding: 20px; color: #6b7280; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Order Confirmed!</h1>
        </div>
        <div class="content">
          <p>Hi <strong>${name}</strong>,</p>
          <p>Thank you for your order! We're excited to let you know that we've received your order and are preparing it for shipment.</p>
          
          <h3>Order Summary:</h3>
          ${items.map(item => `
            <div class="order-item">
              <strong>${item.title}</strong><br>
              Quantity: ${item.quantity} × $${item.price.toFixed(2)}<br>
              Subtotal: $${(item.price * item.quantity).toFixed(2)}
            </div>
          `).join('')}
          
          <div class="total" style="text-align: right; margin-top: 20px;">
            Total: $${subtotal.toFixed(2)}
          </div>
          
          <p>We'll send you another email when your order ships. If you have any questions, feel free to reply to this email!</p>
        </div>
        <div class="footer">
          <p>Thank you for shopping with <strong>Shoply</strong>!</p>
          <p>📍 Ayotebi Street, Ayeedade Community</p>
          <p>📞 +234 903-347-9467</p>
        </div>
      </div>
    </body>
    </html>
  `

  const mailOptions = {
    from: process.env.EMAIL_USER || 'noreply@shoply.com',
    to: email,
    subject: '🎉 Your Shoply Order Confirmation',
    html: emailTemplate
  }

  try {
    const info = await transporter.sendMail(mailOptions)
    console.log('✅ Order confirmation email sent:', info.messageId)
    return true
  } catch (error) {
    console.error('❌ Failed to send order confirmation:', error)
    return false
  }
}

export const sendWelcomeEmail = async (userData) => {
  const { firstName, email } = userData

  const emailTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #10b981; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9fafb; }
        .benefits { background: white; padding: 15px; margin: 10px 0; border-radius: 8px; }
        .footer { text-align: center; padding: 20px; color: #6b7280; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>👋 Welcome to Shoply Community!</h1>
        </div>
        <div class="content">
          <p>Hi <strong>${firstName}</strong>,</p>
          <p>Welcome to the Shoply family! We're thrilled to have you as part of our community.</p>
          
          <div class="benefits">
            <h3>🎁 Your Member Benefits:</h3>
            <ul>
              <li><strong>Early Access:</strong> Be the first to shop new arrivals</li>
              <li><strong>Exclusive Deals:</strong> Members-only discounts and promotions</li>
              <li><strong>Priority Support:</strong> Dedicated customer service</li>
              <li><strong>Community Events:</strong> Invitations to exclusive events</li>
            </ul>
          </div>
          
          <p>Start exploring our collection and enjoy your first purchase with us!</p>
          <p style="text-align: center;">
            <a href="http://localhost:3000" style="background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Start Shopping Now
            </a>
          </p>
        </div>
        <div class="footer">
          <p>Happy shopping!<br><strong>The Shoply Team</strong></p>
        </div>
      </div>
    </body>
    </html>
  `

  const mailOptions = {
    from: process.env.EMAIL_USER || 'welcome@shoply.com',
    to: email,
    subject: '👋 Welcome to Shoply Community!',
    html: emailTemplate
  }

  try {
    const info = await transporter.sendMail(mailOptions)
    console.log('✅ Welcome email sent:', info.messageId)
    return true
  } catch (error) {
    console.error('❌ Failed to send welcome email:', error)
    return false
  }
}