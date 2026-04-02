import connectDB from '@/lib/db';
import Appointment from '@/models/Appointment';
import { SAMPLE_APPOINTMENTS, SEED_SAMPLE_APPOINTMENTS } from './seedData';

/**
 * GET /api/appointments
 * Fetch all appointments sorted by date and time
 * If DB is empty or unavailable, return sample data.
 */
export async function GET() {
  try {
    const db = await connectDB();

    // No MongoDB connection -> return cached sample data fallback
    if (!db) {
      return Response.json(
        {
          success: true,
          data: SAMPLE_APPOINTMENTS,
          message:
            'No MongoDB connection configured. Returning local sample appointments.',
        },
        { status: 200 }
      );
    }

    // Read current appointment count
    const total = await Appointment.countDocuments();

    // If there are no records and seeding is enabled, seed sample data
    if (total === 0 && SEED_SAMPLE_APPOINTMENTS) {
      await Appointment.insertMany(SAMPLE_APPOINTMENTS);
      console.info('Auto-seeded sample appointments.');
    }

    // Fetch appointments (including preloaded ones)
    const appointments = await Appointment.find({})
      .sort({ date: 1, time: 1 })
      .lean();

    return Response.json(
      {
        success: true,
        data: appointments,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/appointments error:', error);
    return Response.json(
      {
        success: false,
        message: 'Failed to fetch appointments',
        error: error.message,
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/appointments
 * Create a new appointment
 */
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, email, date, time, description } = body;

    // Validate required fields
    if (!name || !email || !date || !time) {
      return Response.json(
        {
          success: false,
          message: 'Please provide all required fields',
        },
        { status: 400 }
      );
    }

    // Validate that the date is not in the past
    const appointmentDate = new Date(date);
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    if (appointmentDate < todayStart) {
      return Response.json(
        {
          success: false,
          message: 'Cannot book appointments in the past',
        },
        { status: 400 }
      );
    }

    // Create appointment
    const appointment = await Appointment.create({
      name,
      email,
      date,
      time,
      description: description || '',
    });

    return Response.json(
      {
        success: true,
        message: 'Appointment created successfully',
        data: appointment,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/appointments error:', error);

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
        message: 'Failed to create appointment',
        error: error.message,
      },
      { status: 500 }
    );
  }
}
