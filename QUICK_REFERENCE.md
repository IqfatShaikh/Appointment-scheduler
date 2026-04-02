# 🚀 Quick Reference Card

## Start Here 👇

```bash
# 1. Install packages
npm install

# 2. Create .env.local (copy from template)
cp .env.local.example .env.local

# 3. Add your MongoDB URI to .env.local
# Get it from: https://www.mongodb.com/cloud/atlas

# 4. Start development server
npm run dev

# 5. Open browser
# http://localhost:3000
```

---

## 📍 Key URLs

| Page | URL | Purpose |
|------|-----|---------|
| Home/Booking | http://localhost:3000 | Book new appointments |
| Appointments | http://localhost:3000/appointments | View/Edit/Delete appointments |
| API | http://localhost:3000/api/appointments | REST API endpoints |

---

## 🎯 Main Features at a Glance

✅ Book Appointments - Form with validation
✅ View All - List sorted by date
✅ Edit - Reschedule appointments
✅ Delete - Remove with confirmation
✅ Responsive - Works on all devices
✅ Real-time - Toast notifications
✅ Secure - Server-side validation

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `src/app/page.js` | Home page (booking form) |
| `src/app/appointments/page.js` | Appointments list |
| `src/app/api/appointments/route.js` | POST & GET endpoints |
| `src/app/api/appointments/[id]/route.js` | PUT & DELETE endpoints |
| `models/Appointment.js` | MongoDB schema |
| `lib/db.js` | Database connection |
| `src/components/BookingForm.js` | Booking form component |
| `src/components/AppointmentCard.js` | Appointment display component |

---

## 🔑 MongoDB Setup (2 minutes)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create cluster (keep defaults)
4. Click "Connect" → "Drivers" → Copy string
5. Replace `<password>` and `<username>`
6. Paste into .env.local as MONGODB_URI

---

## 📋 Appointment Schema

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, valid email),
  date: String (required, YYYY-MM-DD, not past),
  time: String (required, HH:MM),
  description: String (optional),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## 🧪 Test Appointment

Copy/paste this to test if your API is working:

```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "date": "2024-12-25",
    "time": "14:00",
    "description": "Test appointment"
  }'
```

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| MONGODB_URI error | Create .env.local and add your URI |
| Connection refused | Make sure MongoDB cluster is active |
| Port 3000 in use | Use `npm run dev -- -p 3001` |
| Appointments not showing | Check MongoDB URI is correct and restart |

---

## 📦 Dependencies Installed

- `next` 16.2.2 - Framework
- `react` 19.2.4 - UI Library
- `react-dom` 19.2.4 - React DOM
- `mongoose` 8.0.0 - MongoDB ODM
- `react-hot-toast` 2.4.1 - Notifications
- `tailwindcss` 4 - Styling

---

## 🎨 Design

- **Colors**: Blue theme (#3B82F6)
- **Layout**: Responsive grid (mobile-first)
- **Font**: Geist sans/mono
- **Spacing**: Tailwind default scale

---

## 📚 See Also

- 📖 README.md - Full documentation
- 📋 SETUP_GUIDE.md - Setup instructions
- 📊 PROJECT_SUMMARY.md - Project overview

---

## ✨ You're All Set!

Your Appointment Scheduler is complete and ready to use.

**Next Step:** Follow the "Start Here" section at the top! 🎉
