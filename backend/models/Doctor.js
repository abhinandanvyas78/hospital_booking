import mongoose from 'mongoose'

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide doctor name'],
    trim: true
  },
  specialty: {
    type: String,
    required: [true, 'Please provide specialty'],
    enum: ['Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General Medicine']
  },
  email: {
    type: String,
    required: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    default: 0
  },
  qualifications: [String],
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  availability: {
    monday: { start: '09:00', end: '18:00', available: true },
    tuesday: { start: '09:00', end: '18:00', available: true },
    wednesday: { start: '09:00', end: '18:00', available: true },
    thursday: { start: '09:00', end: '18:00', available: true },
    friday: { start: '09:00', end: '18:00', available: true },
    saturday: { start: '10:00', end: '16:00', available: true },
    sunday: { available: false }
  },
  bio: String,
  avatar: {
    type: String,
    default: '👨‍⚕️'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Doctor = mongoose.model('Doctor', doctorSchema)

export default Doctor
