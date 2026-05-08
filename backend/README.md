# Hospital Booking Backend

Complete backend for hospital doctor booking system with email notifications.

## 📁 Project Structure

```
backend/
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables
├── config/
│   ├── database.js       # MongoDB connection
│   └── email.js          # Email service (Nodemailer)
├── models/
│   ├── Booking.js        # Booking schema
│   └── Doctor.js         # Doctor schema
└── routes/
    ├── bookings.js       # Booking endpoints
    └── doctors.js        # Doctor endpoints
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- Gmail account (for email notifications)

### Installation

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   
   Edit `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/hospital_booking
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   JWT_SECRET=your_secret_key_here
   FRONTEND_URL=http://localhost:3000
   ```

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Windows: Download from https://www.mongodb.com/try/download/community
# macOS: brew install mongodb-community
# Linux: sudo apt-get install mongodb

# Start MongoDB
mongod

# In .env use:
MONGODB_URI=mongodb://localhost:27017/hospital_booking
```

**Option 2: MongoDB Atlas (Cloud)**
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account and project
3. Create a cluster
4. Get connection string
5. In .env:
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/hospital_booking
```

### Gmail Setup for Email

1. **Enable 2-Factor Authentication**
   - Go to myaccount.google.com
   - Click Security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer" (or your device)
   - Generate password
   - Copy the 16-character password

3. **Update .env**
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  (16-char password)
   ```

### Run the Server

**Development (with auto-reload)**
```bash
npm run dev
```

**Production**
```bash
npm start
```

Server will be running at `http://localhost:5000`

## 📡 API Endpoints

### Bookings

**Create Booking**
```
POST /api/bookings/create
Content-Type: application/json

{
  "patientName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "doctorName": "Dr. Sarah Johnson",
  "specialty": "Cardiology",
  "date": "2024-12-25",
  "time": "10:00 AM",
  "reason": "Regular checkup"
}

Response:
{
  "success": true,
  "message": "Booking created successfully! Confirmation email sent.",
  "booking": {
    "bookingId": "BK1234567890abc",
    "patientName": "John Doe",
    "doctorName": "Dr. Sarah Johnson",
    "date": "2024-12-25T00:00:00Z",
    "time": "10:00 AM",
    "status": "scheduled"
  }
}
```

**Get All Bookings**
```
GET /api/bookings/all

Response:
{
  "success": true,
  "total": 5,
  "bookings": [...]
}
```

**Get Booking by ID**
```
GET /api/bookings/:bookingId
```

**Reschedule Booking**
```
PUT /api/bookings/:bookingId/reschedule
Content-Type: application/json

{
  "date": "2024-12-26",
  "time": "2:00 PM"
}
```

**Cancel Booking**
```
PUT /api/bookings/:bookingId/cancel
```

**Get Patient Bookings**
```
GET /api/bookings/patient/:email
```

### Doctors

**Get All Doctors**
```
GET /api/doctors/all
```

**Get Doctors by Specialty**
```
GET /api/doctors/specialty/:specialty
```

**Get Doctor by ID**
```
GET /api/doctors/:id
```

**Add Doctor (Admin)**
```
POST /api/doctors/add
Content-Type: application/json

{
  "name": "Dr. Sarah Johnson",
  "specialty": "Cardiology",
  "email": "sarah@hospital.com",
  "phone": "+1234567890",
  "experience": 10,
  "qualifications": ["MBBS", "MD Cardiology"],
  "bio": "Expert cardiologist with 10+ years experience"
}
```

**Update Doctor (Admin)**
```
PUT /api/doctors/:id
```

## 📧 Email Features

Automated emails are sent for:
- ✅ Booking confirmation
- ✅ Appointment rescheduling
- ✅ Booking cancellation

Each email includes:
- Professional HTML template
- Booking details
- Important notes
- Hospital contact information

## 🔒 Security

- Email credentials in .env (never commit)
- Input validation on all routes
- MongoDB injection prevention
- CORS enabled for frontend

## 🐛 Troubleshooting

**MongoDB Connection Failed**
- Check if MongoDB is running: `mongod`
- Verify MONGODB_URI in .env
- Check firewall settings for MongoDB Atlas

**Email Not Sending**
- Verify Gmail 2FA is enabled
- Check app password is correct
- Ensure EMAIL_USER and EMAIL_PASSWORD are set
- Check if less secure apps allowed (if not using app password)

**CORS Error**
- Verify FRONTEND_URL in .env matches frontend URL
- Check CORS origin settings in server.js

## 📚 API Testing

Use Postman or similar tool:
1. Import API endpoints
2. Set Content-Type: application/json
3. Add headers if needed
4. Test endpoints

Example Postman environment:
```json
{
  "base_url": "http://localhost:5000",
  "booking_id": "BK1234567890abc"
}
```

## 🚀 Deployment

### Deploy to Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASSWORD=your_password

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy to Railway, Render, or Similar

- Connect Git repository
- Set environment variables in dashboard
- Deploy automatically

## 📝 Notes

- All dates are stored in UTC
- Emails are sent in HTML format
- Booking IDs are unique and auto-generated
- MongoDB stores all data with timestamps

## 🆘 Support

For issues:
1. Check .env configuration
2. Check console logs
3. Verify MongoDB connection
4. Check email service setup
