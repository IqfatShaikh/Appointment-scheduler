'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

/**
 * AppointmentCard Component
 * Displays individual appointment information with edit and delete buttons
 */
export default function AppointmentCard({ appointment, onDelete, onEdit }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: appointment.name,
    email: appointment.email,
    date: appointment.date,
    time: appointment.time,
    description: appointment.description || '',
  });

  const handleDeleteClick = async () => {
    if (
      window.confirm(
        `Are you sure you want to delete the appointment for ${appointment.name}?`
      )
    ) {
      setIsDeleting(true);
      try {
        const response = await fetch(`/api/appointments/${appointment._id}`, {
          method: 'DELETE',
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to delete appointment');
        }

        toast.success('Appointment deleted successfully');
        onDelete(appointment._id);
      } catch (error) {
        console.error('Error deleting appointment:', error);
        toast.error(error.message || 'Failed to delete appointment');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsEditing(true);

    try {
      const response = await fetch(`/api/appointments/${appointment._id}`, {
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

      toast.success('Appointment updated successfully');
      onEdit(data.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating appointment:', error);
      toast.error(error.message || 'Failed to update appointment');
    } finally {
      setIsEditing(false);
    }
  };

  // Format date to readable format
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
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl border border-cyan-500/20 overflow-hidden hover:shadow-cyan-500/30 hover:border-cyan-500/40 transition duration-300 backdrop-blur-sm">
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-100 mb-1">{appointment.name}</h3>
            <p className="text-sm text-cyan-400">{appointment.email}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onEdit && onEdit(appointment)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition text-sm font-semibold transform hover:scale-105"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition text-sm font-semibold"
            >
              {isDeleting ? '⏳' : '🗑️'} {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        <div className="space-y-3 mb-6 pb-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <span className="text-cyan-400 font-semibold text-lg">📅</span>
            <span className="text-gray-300">{formatDate(appointment.date)}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-cyan-400 font-semibold text-lg">🕐</span>
            <span className="text-gray-300">{appointment.time}</span>
          </div>
        </div>

        {appointment.description && (
          <div className="mb-6">
            <p className="text-gray-400 font-semibold text-sm mb-2">📝 Description:</p>
            <p className="text-gray-300 text-sm bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              {appointment.description}
            </p>
          </div>
        )}

        <div className="flex justify-end">
          <p className="text-xs text-gray-500">
            Created: {new Date(appointment.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
