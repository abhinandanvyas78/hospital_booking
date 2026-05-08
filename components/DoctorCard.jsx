import React from 'react'

function DoctorCard({ doctor, onBook }) {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    return (
      <span className="stars">
        {'⭐'.repeat(fullStars)}
        {hasHalfStar && '✨'}
      </span>
    )
  }

  return (
    <div className="doctor-card">
      <div className="doctor-image">
        <span className="doctor-avatar">{doctor.avatar}</span>
      </div>
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <div className="doctor-specialty">{doctor.specialty}</div>
        <div className="doctor-rating">
          {renderStars(doctor.rating)}
          <span className="rating-text">{doctor.rating}/5 ({doctor.reviews} reviews)</span>
        </div>
        <button className="btn btn-book" onClick={onBook}>
          Book Appointment
        </button>
      </div>
    </div>
  )
}

export default DoctorCard
