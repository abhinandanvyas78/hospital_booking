import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

export const sendBookingConfirmationEmail = async (bookingData) => {
  try {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .content { padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 20px; }
        .booking-details { background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; }
        .detail-row { display: flex; justify-content: space-between; margin: 8px 0; }
        .label { font-weight: bold; color: #1e40af; }
        .footer { text-align: center; color: #718096; font-size: 12px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
        .button { background: #1e40af; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏥 HealthCare Plus Hospital</h1>
          <p>Appointment Confirmation</p>
        </div>
        
        <div class="content">
          <h2>Hello ${bookingData.patientName},</h2>
          <p>Your appointment has been successfully booked! Here are your booking details:</p>
          
          <div class="booking-details">
            <div class="detail-row">
              <span class="label">Doctor:</span>
              <span>${bookingData.doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="label">Specialty:</span>
              <span>${bookingData.specialty}</span>
            </div>
            <div class="detail-row">
              <span class="label">Date:</span>
              <span>${new Date(bookingData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="detail-row">
              <span class="label">Time:</span>
              <span>${bookingData.time}</span>
            </div>
            <div class="detail-row">
              <span class="label">Reason:</span>
              <span>${bookingData.reason}</span>
            </div>
            <div class="detail-row">
              <span class="label">Booking ID:</span>
              <span>#${bookingData.bookingId}</span>
            </div>
          </div>
          
          <h3>Important Notes:</h3>
          <ul>
            <li>Please arrive 15 minutes before your scheduled appointment time</li>
            <li>Bring all necessary medical documents and ID proof</li>
            <li>In case you need to reschedule, please inform us at least 24 hours in advance</li>
            <li>For emergencies, call us at: <strong>+1 (555) 123-4567</strong></li>
          </ul>
          
          <p>If you have any questions or need to reschedule, please contact us immediately.</p>
          
          <p style="text-align: center; margin-top: 30px;">
            <a href="${process.env.FRONTEND_URL}" class="button">View More Details</a>
          </p>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 HealthCare Plus Hospital. All rights reserved.</p>
          <p>Email: info@healthcare.com | Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Health Street, Medical City</p>
        </div>
      </div>
    </body>
    </html>
    `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: bookingData.email,
      subject: `Appointment Confirmation - HealthCare Plus Hospital (Booking ID: #${bookingData.bookingId})`,
      html: htmlContent
    }

    await transporter.sendMail(mailOptions)
    console.log(`✅ Email sent to ${bookingData.email}`)
    return true
  } catch (error) {
    console.error(`❌ Email send failed: ${error.message}`)
    throw error
  }
}

export const sendRescheduleEmail = async (bookingData) => {
  try {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .content { padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 20px; }
        .booking-details { background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 15px 0; }
        .detail-row { display: flex; justify-content: space-between; margin: 8px 0; }
        .label { font-weight: bold; color: #10b981; }
        .footer { text-align: center; color: #718096; font-size: 12px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Appointment Rescheduled</h1>
        </div>
        
        <div class="content">
          <h2>Hello ${bookingData.patientName},</h2>
          <p>Your appointment has been successfully rescheduled. Here are the updated details:</p>
          
          <div class="booking-details">
            <div class="detail-row">
              <span class="label">Doctor:</span>
              <span>${bookingData.doctorName}</span>
            </div>
            <div class="detail-row">
              <span class="label">New Date:</span>
              <span>${new Date(bookingData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="detail-row">
              <span class="label">New Time:</span>
              <span>${bookingData.time}</span>
            </div>
          </div>
          
          <p>Thank you for choosing HealthCare Plus Hospital!</p>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 HealthCare Plus Hospital. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
    `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: bookingData.email,
      subject: `Appointment Rescheduled - HealthCare Plus Hospital (Booking ID: #${bookingData.bookingId})`,
      html: htmlContent
    }

    await transporter.sendMail(mailOptions)
    console.log(`✅ Reschedule email sent to ${bookingData.email}`)
    return true
  } catch (error) {
    console.error(`❌ Reschedule email failed: ${error.message}`)
    throw error
  }
}

export const sendCancellationEmail = async (bookingData) => {
  try {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .content { padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 20px; }
        .footer { text-align: center; color: #718096; font-size: 12px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Appointment Cancelled</h1>
        </div>
        
        <div class="content">
          <h2>Hello ${bookingData.patientName},</h2>
          <p>Your appointment with Dr. ${bookingData.doctorName} scheduled for ${new Date(bookingData.date).toLocaleDateString()} at ${bookingData.time} has been cancelled.</p>
          
          <p>If you did not request this cancellation, please contact us immediately at <strong>+1 (555) 123-4567</strong>.</p>
          
          <p>We hope to serve you again soon!</p>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 HealthCare Plus Hospital. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
    `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: bookingData.email,
      subject: `Appointment Cancelled - HealthCare Plus Hospital (Booking ID: #${bookingData.bookingId})`,
      html: htmlContent
    }

    await transporter.sendMail(mailOptions)
    console.log(`✅ Cancellation email sent to ${bookingData.email}`)
    return true
  } catch (error) {
    console.error(`❌ Cancellation email failed: ${error.message}`)
    throw error
  }
}
