import express from 'express'
import Booking from '../models/Booking.js'
import { sendBookingConfirmationEmail, sendRescheduleEmail, sendCancellationEmail } from '../config/email.js'

const router = express.Router()

router.post('/create', async (req, res) => {
  try {
    const { patientName, email, phone, doctorName, specialty, date, time, reason } = req.body

    if (!patientName || !email || !phone || !doctorName || !date || !time || !reason) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const booking = new Booking({
      patientName,
      email,
      phone,
      doctorName,
      specialty,
      date: new Date(date),
      time,
      reason,
      status: 'scheduled'
    })

    await booking.save()

    const bookingData = {
      bookingId: booking.bookingId,
      patientName: booking.patientName,
      email: booking.email,
      phone: booking.phone,
      doctorName: booking.doctorName,
      specialty: booking.specialty,
      date: booking.date,
      time: booking.time,
      reason: booking.reason
    }

    await sendBookingConfirmationEmail(bookingData)

    res.status(201).json({
      success: true,
      message: 'Booking created successfully! Confirmation email sent.',
      booking: {
        bookingId: booking.bookingId,
        patientName: booking.patientName,
        doctorName: booking.doctorName,
        date: booking.date,
        time: booking.time,
        status: booking.status
      }
    })
  } catch (error) {
    console.error('Booking error:', error)
    res.status(500).json({ error: error.message })
  }
})

router.get('/all', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 })
    res.json({
      success: true,
      total: bookings.length,
      bookings
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId })
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    
    res.json({
      success: true,
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.put('/:bookingId/reschedule', async (req, res) => {
  try {
    const { date, time } = req.body
    
    if (!date || !time) {
      return res.status(400).json({ error: 'Date and time are required' })
    }
    
    const booking = await Booking.findOne({ bookingId: req.params.bookingId })
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    
    booking.date = new Date(date)
    booking.time = time
    booking.status = 'rescheduled'
    
    await booking.save()
    
    const bookingData = {
      bookingId: booking.bookingId,
      patientName: booking.patientName,
      email: booking.email,
      doctorName: booking.doctorName,
      date: booking.date,
      time: booking.time
    }
    
    await sendRescheduleEmail(bookingData)
    
    res.json({
      success: true,
      message: 'Booking rescheduled successfully! Confirmation email sent.',
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.put('/:bookingId/cancel', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId })
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    
    booking.status = 'cancelled'
    await booking.save()
    
    const bookingData = {
      bookingId: booking.bookingId,
      patientName: booking.patientName,
      email: booking.email,
      doctorName: booking.doctorName,
      date: booking.date,
      time: booking.time
    }
    
    await sendCancellationEmail(bookingData)
    
    res.json({
      success: true,
      message: 'Booking cancelled successfully! Cancellation email sent.',
      booking
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/patient/:email', async (req, res) => {
  try {
    const bookings = await Booking.find({ email: req.params.email }).sort({ createdAt: -1 })
    res.json({
      success: true,
      total: bookings.length,
      bookings
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
