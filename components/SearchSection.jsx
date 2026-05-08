import React, { useState } from 'react'

function SearchSection() {
  const [formData, setFormData] = useState({
    specialty: 'Select Specialty',
    date: '',
    time: 'Morning (9 AM - 12 PM)'
  })

  const specialties = [
    'Select Specialty',
    'Cardiology',
    'Dermatology',
    'Pediatrics',
    'Orthopedics',
    'General Medicine'
  ]

  const times = [
    'Morning (9 AM - 12 PM)',
    'Afternoon (12 PM - 5 PM)',
    'Evening (5 PM - 8 PM)'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (formData.specialty === 'Select Specialty' || !formData.date || !formData.time) {
      alert('Please fill in all search fields')
      return
    }
    alert(`Searching for ${formData.specialty} doctors on ${formData.date} in the ${formData.time}...`)
    document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="search-section">
      <h2>Find Your Doctor</h2>
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-grid">
          <div className="form-group">
            <label htmlFor="specialty">Specialty</label>
            <select 
              id="specialty"
              name="specialty" 
              value={formData.specialty}
              onChange={handleChange}
            >
              {specialties.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Preferred Date</label>
            <input 
              type="date" 
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Preferred Time</label>
            <select 
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            >
              {times.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-search">
            Search Doctors
          </button>
        </div>
      </form>
    </div>
  )
}

export default SearchSection
