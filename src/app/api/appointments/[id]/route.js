import connectDB from '@/lib/db';
import Appointment from '@/models/Appointment';
import { ObjectId } from 'mongodb';

/**
 * DELETE /api/appointments/:id
 * Delete an appointment by ID
 */
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = params;

    // Validate MongoDB ObjectId
    if (!ObjectId.isValid(id)) {
      return Response.json(
        {
          success: false,
          message: 'Invalid appointment ID',
        },
        { status: 400 }
      );
    }

    // Delete the appointment
    const appointment = await Appointment.findByIdAndDelete(id);

    if (!appointment) {
      return Response.json(
        {
          success: false,
          message: 'Appointment not found',
        },
        { status: 404 }
      );
    }

    return Response.json(
      {
        success: true,
        message: 'Appointment deleted successfully',
        data: appointment,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE /api/appointments/:id error:', error);
    return Response.json(
      {
        success: false,
        message: 'Failed to delete appointment',
        error: error.message,
      },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/appointments/:id
 * Update/reschedule an appointment
 */
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = params;
    const body = await request.json();
    const { name, email, date, time, description } = body;

    // Validate MongoDB ObjectId
    if (!ObjectId.isValid(id)) {
      return Response.json(
        {
          success: false,
          message: 'Invalid appointment ID',
        },
        { status: 400 }
      );
    }

    // Check if appointment exists
    const existingAppointment = await Appointment.findById(id);
    if (!existingAppointment) {
      return Response.json(
        {
          success: false,
          message: 'Appointment not found',
        },
        { status: 404 }
      );
    }

    // Validate that the new date is not in the past (if date is being changed)
    if (date) {
      const appointmentDate = new Date(date);
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      if (appointmentDate < todayStart) {
        return Response.json(
          {
            success: false,
            message: 'Cannot reschedule to a date in the past',
          },
          { status: 400 }
        );
      }
    }

    // Update appointment with provided fields
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (date) updateData.date = date;
    if (time) updateData.time = time;
    if (description !== undefined) updateData.description = description;

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    return Response.json(
      {
        success: true,
        message: 'Appointment updated successfully',
        data: updatedAppointment,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('PUT /api/appointments/:id error:', error);

    // Handle validation errors from Mongoose
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors)
        .map((err) => err.message)
        .join(', ');
      return Response.json(
        {
          success: false,
          message: messages,
        },
        { status: 400 }
      );
    }

    return Response.json(
      {
        success: false,
        message: 'Failed to update appointment',
        error: error.message,
      },
      { status: 500 }
    );
  }
}
