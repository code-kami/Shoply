import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/shoply'

export const connectDB = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      heartbeatFrequencyMS: 1000, // Check connection health every second
    })
    console.log('✅ Connected to MongoDB')
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message)
    if (err.name === 'MongoServerError' && err.code === 8000) {
      console.error('⚠️  Authentication failed - please check your MongoDB username and password')
      console.error('💡 Tip: Make sure your MongoDB Atlas user has the correct permissions')
    }
    process.exit(1)
  }
}

export default connectDB