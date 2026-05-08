import React from 'react'

function Hero() {
  const scrollToSearch = () => {
    document.querySelector('.search-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleEmergency = () => {
    alert('🚨 Emergency: 911\n\nEmergency services are now being contacted...')
  }

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Your Health, Our Priority</h1>
        <p>Book an appointment with our expert doctors today</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToSearch}>
            Book Now
          </button>
          <button className="btn btn-secondary" onClick={handleEmergency}>
            🚨 Emergency
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
