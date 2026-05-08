import React, { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import SearchSection from './components/SearchSection'
import Features from './components/Features'
import DoctorsList from './components/DoctorsList'
import BookingModal from './components/BookingModal'
import Footer from './components/Footer'
import './styles/App.css'

function App() {
  const [showModal, setShowModal] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  const handleBooking = (doctor) => {
    setSelectedDoctor(doctor)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedDoctor(null)
  }

  const handleSubmitBooking = (bookingData) => {
    alert(`✓ Appointment successfully booked with ${selectedDoctor.name}!\n\nYou will receive a confirmation email at ${bookingData.email}`)
    handleCloseModal()
  }

  return (
    <div className="app">
      <Navigation />
      <Hero />
      <SearchSection />
      <Features />
      <DoctorsList onBooking={handleBooking} />
      {showModal && (
        <BookingModal 
          doctor={selectedDoctor} 
          onClose={handleCloseModal}
          onSubmit={handleSubmitBooking}
        />
      )}
      <Footer />
    </div>
  )
}

export default App
