import Link from 'next/link';
import BookingForm from '@/components/BookingForm';

/**
 * Home Page - Booking Form
 * This page displays the appointment booking form
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header Navigation */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-cyan-500/20 shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">📅</div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Appointment Scheduler
            </h1>
          </div>
          <Link
            href="/appointments"
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition duration-300 font-semibold shadow-lg transform hover:scale-105"
          >
            View Appointments
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 md:p-12 border border-cyan-500/20 backdrop-blur-sm">
          <div className="mb-10">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Schedule Your Perfect Appointment
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Fill out the form below to book your appointment. Get instant confirmation and manage all your appointments in one place.
            </p>
          </div>

          {/* Booking Form Component */}
          <BookingForm />
        </div>

        {/* Footer Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition hover:shadow-cyan-500/20">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="font-bold text-cyan-400 mb-2 text-lg">Quick & Easy</h3>
            <p className="text-gray-400 text-sm">
              Simple form that takes just 60 seconds to complete.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition hover:shadow-cyan-500/20">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="font-bold text-blue-400 mb-2 text-lg">Secure</h3>
            <p className="text-gray-400 text-sm">
              Your data is protected with industry-standard security.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition hover:shadow-cyan-500/20">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-purple-400 mb-2 text-lg">Instant</h3>
            <p className="text-gray-400 text-sm">
              Get instant confirmation of your booking immediately.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
