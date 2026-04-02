# Appointment Scheduler

A full-stack appointment booking application built with Next.js 16, React 19, Tailwind CSS, MongoDB, and Mongoose.

## 🚀 Features

- **📅 Book Appointments** - Simple form to schedule appointments with name, email, date, time, and description
- **📋 View Appointments** - See all booked appointments in a clean, organized list
- **✏️ Edit Appointments** - Reschedule or modify existing appointments
- **🗑️ Delete Appointments** - Remove appointments with confirmation
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **✅ Form Validation** - Client-side and server-side validation for all inputs
- **🔒 Secure** - MongoDB validation and secure API endpoints
- **⚡ Real-time Feedback** - Toast notifications for all actions
- **🔄 Sorted Display** - Appointments automatically sorted by date and time
- **🚫 Past Date Prevention** - Cannot book appointments in the past

## 📋 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Server-side Mongoose validation + Client-side form validation
- **Notifications**: React Hot Toast
- **Package Manager**: npm

## 📁 Project Structure

```
appointment-scheduler/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── appointments/
│   │   │       ├── route.js          # POST, GET /api/appointments
│   │   │       └── [id]/route.js     # PUT, DELETE /api/appointments/:id
│   │   ├── appointments/
│   │   │   └── page.js               # Appointments list page
│   │   ├── layout.js                 # Root layout with Toaster provider
│   │   ├── page.js                   # Home page with booking form
│   │   └── globals.css               # Global styles
│   └── components/
│       ├── BookingForm.js            # Appointment booking form component
│       └── AppointmentCard.js        # Appointment card component
├── lib/
│   └── db.js                          # MongoDB connection setup
├── models/
│   └── Appointment.js                 # Mongoose appointment model/schema
├── .env.local.example                # Environment variables template
├── next.config.mjs                    # Next.js configuration
├── package.json                       # Dependencies and scripts
├── tailwind.config.js                # Tailwind CSS configuration
├── postcss.config.mjs                # PostCSS configuration
└── README.md                          # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- MongoDB Atlas account (free tier available at https://www.mongodb.com/cloud/atlas)

### Steps

1. **Navigate to project folder**
   ```bash
   cd appointment-scheduler
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account and new cluster
   - Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)

4. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your MongoDB URI:
   ```
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/appointment_scheduler?retryWrites=true&w=majority
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Booking an Appointment

1. Navigate to the home page (http://localhost:3000)
2. Fill in the booking form:
   - **Name**: Your full name (required)
   - **Email**: Valid email address (required)
   - **Date**: Select a future date (required)
   - **Time**: Select time for appointment (required)
   - **Description**: Optional details about your appointment
3. Click "Book Appointment"
4. You'll be redirected to the appointments page

### Viewing Appointments

1. Click "View Appointments" or navigate to `/appointments`
2. See all your booked appointments sorted by date and time
3. Appointments show: name, email, date, time, and description

### Editing an Appointment

1. Go to the appointments page
2. Click the "Edit" button on any appointment
3. Modify the details in the form
4. Click "Save Changes"
5. The appointment will be updated immediately

### Deleting an Appointment

1. Go to the appointments page
2. Click the "Delete" button on any appointment
3. Confirm the deletion when prompted
4. The appointment will be removed

## 🔌 API Endpoints

### GET /api/appointments
Fetch all appointments sorted by date and time.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "date": "2024-04-15",
      "time": "10:30",
      "description": "Consultation",
      "createdAt": "2024-04-02T10:30:00.000Z",
      "updatedAt": "2024-04-02T10:30:00.000Z"
    }
  ]
}
```

### POST /api/appointments
Create a new appointment.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "date": "2024-04-15",
  "time": "10:30",
  "description": "Consultation"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Appointment created successfully",
  "data": { /* appointment object */ }
}
```

### PUT /api/appointments/:id
Update an existing appointment.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "date": "2024-04-16",
  "time": "14:00",
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Appointment updated successfully",
  "data": { /* updated appointment object */ }
}
```

### DELETE /api/appointments/:id
Delete an appointment.

**Response (200):**
```json
{
  "success": true,
  "message": "Appointment deleted successfully",
  "data": { /* deleted appointment object */ }
}
```

## 🎨 UI Features

### Responsive Design
- Mobile-first approach using Tailwind CSS
- Fully responsive on all screen sizes
- Clean, modern aesthetic with blue color scheme

### User Feedback
- Success notifications when actions complete
- Error messages for failed operations
- Loading states for async operations
- Confirmation dialogs for destructive actions

### Form Validation
- Client-side validation with helpful error messages
- Server-side Mongoose validation
- Email format validation
- Prevents booking past dates
- Max character limits on text fields

### Accessibility
- Semantic HTML elements
- Proper label associations
- Focus management
- Keyboard navigation support

## 🧪 Testing the Application

### Test Booking Creation
1. Go to home page
2. Fill in the form with test data
3. Verify success message appears
4. Check appointments page shows the new appointment

### Test Validation
1. Try submitting with empty fields
2. Try entering invalid email
3. Try selecting past date
4. All should show validation errors

### Test Edit Functionality
1. Go to appointments page
2. Click Edit on an appointment
3. Modify the details
4. Save and verify changes

### Test Delete Functionality
1. Go to appointments page
2. Click Delete on an appointment
3. Confirm deletion
4. Verify appointment is removed

## 🛡️ Database Schema

### Appointment Model

```javascript
{
  _id: ObjectId,
  name: String (required, max 100),
  email: String (required, must be valid email),
  date: String (required, format YYYY-MM-DD),
  time: String (required, format HH:MM),
  description: String (optional, max 500),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 📦 Available Scripts

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variable `MONGODB_URI`
5. Deploy!

### Deploy Elsewhere

Make sure to:
1. Build the app: `npm run build`
2. Set the `MONGODB_URI` environment variable
3. Start production server: `npm start`

## 🔐 Security Considerations

- MongoDB connection strings stored in `.env.local` (not committed)
- Mongoose validation prevents invalid data
- Client-side validation for better UX
- Proper error handling without exposing sensitive info
- API routes validate all inputs

## 🐛 Troubleshooting

### "Please define the MONGODB_URI environment variable"
- Make sure `.env.local` file exists
- Verify `MONGODB_URI` is set correctly
- Restart the development server

### Connection refused errors
- Check MongoDB Atlas cluster is created and active
- Verify connection string is correct
- Check IP whitelist in MongoDB Atlas (should allow all)

### Form not submitting
- Check browser console for errors
- Verify all required fields are filled
- Check that the API is responding (Network tab)

### Appointments not displaying
- Check MongoDB connection in console
- Verify appointments exist in database
- Try refreshing the page

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [MongoDB](https://docs.mongodb.com)
- [Mongoose](https://mongoosejs.com)

## 📝 Future Enhancements

- Email notifications when appointments are booked/modified
- Calendar view of appointments
- Appointment reminders
- Multiple appointment types
- Admin dashboard for appointment management
- SMS notifications
- Payment integration
- User authentication and profiles
- Availability slots management

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a full-stack Next.js example application.

---

Happy scheduling! 📅✨
