import React, { useState } from 'react'

function BookingModal({ doctor, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    time: '9:00 AM',
    reason: ''
  })

  const times = [
    '9:00 AM', '10:00 AM', '11:00 AM',
    '2:00 PM', '3:00 PM', '4:00 PM'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.patientName || !formData.email || !formData.phone || 
        !formData.date || !formData.reason) {
      alert('Please fill in all fields')
      return
    }
    
    onSubmit(formData)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Book Your Appointment</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Doctor</label>
            <input 
              type="text" 
              value={doctor.name} 
              disabled 
              className="input-disabled"
            />
          </div>

          <div className="form-group">
            <label htmlFor="patientName">Patient Name *</label>
            <input 
              type="text" 
              id="patientName"
              name="patientName"
              placeholder="Enter your full name"
              value={formData.patientName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input 
              type="email" 
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input 
              type="tel" 
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Preferred Date *</label>
            <input 
              type="date" 
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Preferred Time *</label>
            <select 
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              {times.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="reason">Reason for Visit *</label>
            <input 
              type="text" 
              id="reason"
              name="reason"
              placeholder="Brief description of your health concern"
              value={formData.reason}
              onChange={handleChange}
              required
            />
          </div>

          <div className="modal-buttons">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookingModal
