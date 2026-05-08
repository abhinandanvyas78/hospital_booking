import express from 'express'
import Doctor from '../models/Doctor.js'

const router = express.Router()

router.get('/all', async (req, res) => {
  try {
    const doctors = await Doctor.find()
    res.json({
      success: true,
      total: doctors.length,
      doctors
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/specialty/:specialty', async (req, res) => {
  try {
    const doctors = await Doctor.find({ specialty: req.params.specialty })
    res.json({
      success: true,
      total: doctors.length,
      doctors
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' })
    }
    
    res.json({
      success: true,
      doctor
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/add', async (req, res) => {
  try {
    const { name, specialty, email, phone, experience, qualifications, bio } = req.body
    
    const doctor = new Doctor({
      name,
      specialty,
      email,
      phone,
      experience,
      qualifications: qualifications || [],
      bio
    })
    
    await doctor.save()
    
    res.status(201).json({
      success: true,
      message: 'Doctor added successfully',
      doctor
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' })
    }
    
    res.json({
      success: true,
      message: 'Doctor updated successfully',
      doctor
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
