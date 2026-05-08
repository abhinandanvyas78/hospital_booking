import React from 'react'
import FeatureCard from './FeatureCard'

function Features() {
  const features = [
    {
      id: 1,
      icon: '👨‍⚕️',
      title: 'Expert Doctors',
      description: 'Our team consists of highly qualified and experienced medical professionals dedicated to your care.'
    },
    {
      id: 2,
      icon: '⏱️',
      title: 'Quick Appointments',
      description: 'Book your appointment online in just a few clicks and get fast access to quality healthcare.'
    },
    {
      id: 3,
      icon: '❤️',
      title: 'Complete Care',
      description: 'From diagnosis to treatment and follow-up, we provide comprehensive medical solutions.'
    },
    {
      id: 4,
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Your health data is protected with the latest security measures and privacy standards.'
    },
    {
      id: 5,
      icon: '🏥',
      title: 'Modern Facilities',
      description: 'Equipped with state-of-the-art medical technology and comfortable patient care areas.'
    },
    {
      id: 6,
      icon: '📞',
      title: '24/7 Support',
      description: 'Our customer support team is always available to help you with any questions or concerns.'
    }
  ]

  return (
    <section className="features" id="features">
      <h2 className="section-title">Why Choose Us</h2>
      <div className="features-grid">
        {features.map(feature => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  )
}

export default Features
