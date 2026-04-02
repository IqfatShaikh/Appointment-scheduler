'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import AppointmentCard from '@/components/AppointmentCard';

/**
 * Appointments Page
 * Displays all booked appointments with options to edit and delete
 */
export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  /**
   * Fetch appointments from API
   */
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/appointments');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch appointments');
      }

      setAppointments(data.data || []);
    } catch (err) {
      console.error('Error fetching appointments:', err);
      setError(err.message || 'Failed to load appointments');
      toast.error('Failed to load appointments');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle delete appointment
   */
  const handleDelete = (id) => {
    setAppointments((prev) => prev.filter((apt) => apt._id !== id));
  };

  /**
   * Handle edit appointment
   */
  const handleEdit = (appointment) => {
    setEditingId(appointment._id);
    setEditFormData({
      name: appointment.name,
      email: appointment.email,
      date: appointment.date,
      time: appointment.time,
      description: appointment.description || '',
    });
  };

  /**
   * Handle edit form changes
   */
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Handle edit form submission
   */
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const response = await fetch(`/api/appointments/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editFormData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update appointment');
      }

      // Update the appointment in the list
      setAppointments((prev) =>
        prev.map((apt) => (apt._id === editingId ? data.data : apt))
      );

      toast.success('Appointment updated successfully');
      setEditingId(null);
      setEditFormData(null);
    } catch (error) {
      console.error('Error updating appointment:', error);
      toast.error(error.message || 'Failed to update appointment');
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Format date to readable format
   */
  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header Navigation */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-cyan-500/20 shadow-lg sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">📋</div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              My Appointments
            </h1>
          </div>
          <Link
            href="/"
            className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition duration-300 font-semibold shadow-lg transform hover:scale-105"
          >
            + New Appointment
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center min-h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-700 border-t-cyan-500"></div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/50 rounded-xl p-8 text-center backdrop-blur-sm">
            <p className="text-red-300 font-semibold mb-4 text-lg">⚠️ {error}</p>
            <button
              onClick={fetchAppointments}
              className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg transition shadow-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && appointments.length === 0 && (
          <div className="text-center py-16">
            <div className="text-7xl mb-6 animate-bounce">📭</div>
            <h2 className="text-3xl font-bold text-slate-100 mb-3">
              No appointments yet
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              You don't have any appointments scheduled. Let's create your first one!
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition font-semibold shadow-lg transform hover:scale-105"
            >
              Book an Appointment
            </Link>
          </div>
        )}

        {/* Appointments Count */}
        {!isLoading && !error && appointments.length > 0 && (
          <div className="mb-8 p-4 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 rounded-lg border border-cyan-500/30 backdrop-blur-sm">
            <p className="text-gray-300 text-lg">
              📌 You have <span className="font-bold text-cyan-400">{appointments.length}</span>{' '}
              appointment{appointments.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Appointments List */}
        {!isLoading && !error && appointments.length > 0 && (
          <div className="space-y-6">
            {appointments.map((appointment, index) => (
              <div key={appointment._id ?? `appointment-${index}`}>
                {editingId === appointment._id ? (
                  // Edit Form
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl p-8 border-2 border-cyan-500/50 backdrop-blur-sm">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6">
                      ✏️ Edit Appointment
                    </h3>
                    <form onSubmit={handleEditSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-cyan-400 mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={editFormData.name}
                            onChange={handleEditChange}
                            className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-100 transition hover:border-cyan-500/50"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-cyan-400 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={editFormData.email}
                            onChange={handleEditChange}
                            className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-100 transition hover:border-cyan-500/50"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-cyan-400 mb-2">
                            Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={editFormData.date}
                            onChange={handleEditChange}
                            className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-100 transition hover:border-cyan-500/50"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-cyan-400 mb-2">
                            Time
                          </label>
                          <input
                            type="time"
                            name="time"
                            value={editFormData.time}
                            onChange={handleEditChange}
                            className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-100 transition hover:border-cyan-500/50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-cyan-400 mb-2">
                          Description
                        </label>
                        <textarea
                          name="description"
                          value={editFormData.description}
                          onChange={handleEditChange}
                          rows="3"
                          className="w-full px-4 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-100 resize-none transition hover:border-cyan-500/50"
                        ></textarea>
                      </div>

                      <div className="flex gap-4 justify-end pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setEditFormData(null);
                          }}
                          className="px-6 py-2 bg-slate-700 text-slate-100 rounded-lg hover:bg-slate-600 transition font-semibold border border-slate-600 hover:border-slate-500"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSaving}
                          className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-lg disabled:cursor-not-allowed transition font-semibold shadow-lg"
                        >
                          {isSaving ? '⏳ Saving...' : '💾 Save Changes'}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  // Appointment Card
                  <AppointmentCard
                    appointment={appointment}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
