import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/database.js'
import bookingRouter from './routes/bookings.js'
import doctorRouter from './routes/doctors.js'

dotenv.config()

const app = express()

connectDB()

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/bookings', bookingRouter)
app.use('/api/doctors', doctorRouter)

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: err.message })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📧 Email service: ${process.env.EMAIL_SERVICE}`)
})
