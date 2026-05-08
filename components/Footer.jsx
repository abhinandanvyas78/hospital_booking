import React from 'react'

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About Us</h4>
          <ul>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Mission & Vision</a></li>
            <li><a href="#">Awards</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Emergency Care</a></li>
            <li><a href="#">Surgery</a></li>
            <li><a href="#">Consultation</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+15551234567">Phone: +1 (555) 123-4567</a></li>
            <li><a href="mailto:info@healthcare.com">Email: info@healthcare.com</a></li>
            <li><span>Address: 123 Health Street, Medical City</span></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" title="Facebook">f</a>
            <a href="#" title="Twitter">𝕏</a>
            <a href="#" title="LinkedIn">in</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 HealthCare Plus Hospital. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
