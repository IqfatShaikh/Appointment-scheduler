# Appointment Scheduler - Quick Start Guide

## ⚙️ 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create MongoDB Account (2 minutes)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with Google or Email
3. Create a free cluster (default settings are fine)
4. Click "Connect" → "Drivers" → Copy connection string
5. Replace `<password>` and `<username>` in the string

### 3. Setup Environment Variables
```bash
# Copy the template
cp .env.local.example .env.local
```

Edit `.env.local` and paste your MongoDB connection string:
```
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/appointment_scheduler?retryWrites=true&w=majority
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Open Browser
Go to http://localhost:3000

---

## ✅ Verify Installation

- [ ] Home page loads with booking form
- [ ] Can fill in the form
- [ ] Can submit an appointment
- [ ] Get redirected to appointments page
- [ ] New appointment appears in the list
- [ ] Can edit appointment
- [ ] Can delete appointment

---

## 📁 Generated Project Files

### Backend Files
- ✅ `lib/db.js` - MongoDB connection manager
- ✅ `models/Appointment.js` - Mongoose schema
- ✅ `src/app/api/appointments/route.js` - POST & GET endpoints
- ✅ `src/app/api/appointments/[id]/route.js` - PUT & DELETE endpoints

### Frontend Files
- ✅ `src/app/page.js` - Home/Booking page
- ✅ `src/app/appointments/page.js` - Appointments list page
- ✅ `src/components/BookingForm.js` - Booking form component
- ✅ `src/components/AppointmentCard.js` - Appointment display component
- ✅ `src/app/layout.js` - Root layout with toast notifications

### Config Files
- ✅ `package.json` - Updated with dependencies
- ✅ `.env.local.example` - Environment template
- ✅ `README.md` - Full documentation

---

## 🚀 Next Steps

1. **Test the Application**
   - Book a test appointment
   - Edit it
   - Delete it

2. **Customize**
   - Change colors in Tailwind classes
   - Add more fields to appointments
   - Add user authentication

3. **Deploy**
   - Push to GitHub
   - Deploy to Vercel (free)
   - Set MongoDB URI in environment variables

---

## 🆘 Need Help?

### MongoDB Connection Issues
- Ensure cluster is "ACTIVE" (not paused)
- Add your IP to whitelist: Network Access → Add IP Address → Allow Access from Anywhere
- Try connection string in MongoDB Atlas Connection Assistant

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Database Appears Empty
- Check if appointments were actually created (check Network tab)
- Verify MongoDB URI is correct
- Restart dev server

---

## 📚 API Testing

### Create Appointment
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "date": "2024-12-25",
    "time": "10:30",
    "description": "Test appointment"
  }'
```

### Get All Appointments
```bash
curl http://localhost:3000/api/appointments
```

---

Happy scheduling! 🎉
