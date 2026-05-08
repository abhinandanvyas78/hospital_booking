import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    required: true
  },
  patientName: {
    type: String,
    required: [true, 'Please provide patient name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Please provide phone number'],
    trim: true
  },
  doctorName: {
    type: String,
    required: [true, 'Please select a doctor']
  },
  specialty: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please provide appointment date']
  },
  time: {
    type: String,
    required: [true, 'Please provide appointment time']
  },
  reason: {
    type: String,
    required: [true, 'Please provide reason for visit'],
    trim: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'rescheduled', 'cancelled', 'completed'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

bookingSchema.pre('save', function(next) {
  if (!this.bookingId) {
    this.bookingId = 'BK' + Date.now() + Math.random().toString(36).substr(2, 9)
  }
  this.updatedAt = Date.now()
  next()
})

const Booking = mongoose.model('Booking', bookingSchema)

export default Booking
