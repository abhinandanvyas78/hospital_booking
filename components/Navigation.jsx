import React from 'react'

function Navigation() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-icon">🏥</span>
          <span className="logo-text">HealthCare Plus</span>
        </div>
        <ul className="nav-links">
          <li><a href="#" onClick={() => scrollToSection('home')}>Home</a></li>
          <li><a href="#" onClick={() => scrollToSection('doctors')}>Doctors</a></li>
          <li><a href="#" onClick={() => scrollToSection('features')}>Services</a></li>
          <li><a href="#" onClick={() => scrollToSection('footer')}>Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
