import React from 'react'
import DoctorCard from './DoctorCard'

function DoctorsList({ onBooking }) {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      rating: 4.8,
      reviews: 240,
      avatar: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Dermatology',
      rating: 5.0,
      reviews: 180,
      avatar: '👨‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Emily Williams',
      specialty: 'Pediatrics',
      rating: 4.9,
      reviews: 220,
      avatar: '👩‍⚕️'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Orthopedics',
      rating: 4.7,
      reviews: 210,
      avatar: '👨‍⚕️'
    },
    {
      id: 5,
      name: 'Dr. Lisa Anderson',
      specialty: 'General Medicine',
      rating: 5.0,
      reviews: 195,
      avatar: '👩‍⚕️'
    },
    {
      id: 6,
      name: 'Dr. Robert Martinez',
      specialty: 'Cardiology',
      rating: 4.8,
      reviews: 190,
      avatar: '👨‍⚕️'
    }
  ]

  return (
    <section className="doctors" id="doctors">
      <h2 className="section-title">Our Doctors</h2>
      <div className="doctors-grid">
        {doctors.map(doctor => (
          <DoctorCard 
            key={doctor.id} 
            doctor={doctor}
            onBook={() => onBooking(doctor)}
          />
        ))}
      </div>
    </section>
  )
}

export default DoctorsList
