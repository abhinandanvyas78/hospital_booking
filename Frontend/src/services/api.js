const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const bookingAPI = {
  createBooking: async (bookingData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error creating booking:', error)
      throw error
    }
  },

  getAllBookings: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/all`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching bookings:', error)
      throw error
    }
  },

  getBookingById: async (bookingId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching booking:', error)
      throw error
    }
  },

  rescheduleBooking: async (bookingId, date, time) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/reschedule`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ date, time })
      })

      return await response.json()
    } catch (error) {
      console.error('Error rescheduling booking:', error)
      throw error
    }
  },

  cancelBooking: async (bookingId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${bookingId}/cancel`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      return await response.json()
    } catch (error) {
      console.error('Error cancelling booking:', error)
      throw error
    }
  },

  getPatientBookings: async (email) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/patient/${email}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching patient bookings:', error)
      throw error
    }
  }
}

export const doctorAPI = {
  getAllDoctors: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/doctors/all`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching doctors:', error)
      throw error
    }
  },

  getDoctorsBySpecialty: async (specialty) => {
    try {
      const response = await fetch(`${API_BASE_URL}/doctors/specialty/${specialty}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching doctors by specialty:', error)
      throw error
    }
  },

  getDoctorById: async (doctorId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/doctors/${doctorId}`)
      return await response.json()
    } catch (error) {
      console.error('Error fetching doctor:', error)
      throw error
    }
  }
}
