const express = require('express');
const { body, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { auth, counselorAuth } = require('../middleware/auth');
const moment = require('moment');

const router = express.Router();

// Get available counselors
router.get('/counselors', auth, async (req, res) => {
  try {
    const counselors = await User.find({
      role: 'counselor',
      isActive: true
    }).select('firstName lastName department email phone');

    res.json({ counselors });
  } catch (error) {
    console.error('Get counselors error:', error);
    res.status(500).json({ message: 'Failed to get counselors' });
  }
});

// Get counselor availability
router.get('/counselor/:counselorId/availability', auth, async (req, res) => {
  try {
    const { counselorId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const startDate = moment(date).startOf('day');
    const endDate = moment(date).endOf('day');

    // Get existing appointments for the date
    const existingAppointments = await Appointment.find({
      counselorId,
      scheduledDate: {
        $gte: startDate.toDate(),
        $lte: endDate.toDate()
      },
      status: { $in: ['scheduled', 'confirmed', 'in-progress'] }
    });

    // Generate available time slots (9 AM to 5 PM, 1-hour slots)
    const availableSlots = [];
    const startHour = 9;
    const endHour = 17;

    for (let hour = startHour; hour < endHour; hour++) {
      const slotTime = moment(date).hour(hour).minute(0);
      const isBooked = existingAppointments.some(appointment => 
        moment(appointment.scheduledDate).hour() === hour
      );

      if (!isBooked && slotTime.isAfter(moment())) {
        availableSlots.push({
          time: slotTime.format('HH:mm'),
          datetime: slotTime.toDate(),
          available: true
        });
      }
    }

    res.json({ 
      date,
      counselorId,
      availableSlots 
    });
  } catch (error) {
    console.error('Get availability error:', error);
    res.status(500).json({ message: 'Failed to get availability' });
  }
});

// Book appointment
router.post('/book', auth, [
  body('counselorId').notEmpty().withMessage('Counselor ID is required'),
  body('scheduledDate').isISO8601().withMessage('Valid date is required'),
  body('reason').notEmpty().withMessage('Reason is required'),
  body('appointmentType').isIn(['individual', 'group', 'emergency', 'follow-up', 'screening'])
    .withMessage('Invalid appointment type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      counselorId,
      scheduledDate,
      reason,
      appointmentType = 'individual',
      duration = 60,
      location = 'counseling-center',
      priority = 'normal',
      isAnonymous = false,
      emergencyContact
    } = req.body;

    // Check if counselor exists and is active
    const counselor = await User.findOne({
      _id: counselorId,
      role: 'counselor',
      isActive: true
    });

    if (!counselor) {
      return res.status(400).json({ message: 'Counselor not found or inactive' });
    }

    // Check for time conflicts
    const appointmentTime = moment(scheduledDate);
    const existingAppointment = await Appointment.findOne({
      counselorId,
      scheduledDate: {
        $gte: appointmentTime.startOf('hour').toDate(),
        $lt: appointmentTime.endOf('hour').toDate()
      },
      status: { $in: ['scheduled', 'confirmed', 'in-progress'] }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'Time slot is already booked' });
    }

    // Create appointment
    const appointment = new Appointment({
      studentId: req.user._id,
      counselorId,
      appointmentType,
      scheduledDate: appointmentTime.toDate(),
      duration,
      location,
      reason,
      priority,
      isAnonymous,
      emergencyContact
    });

    await appointment.save();

    // Send confirmation (in a real app, this would send email/SMS)
    console.log(`Appointment booked for ${req.user.firstName} with ${counselor.firstName} on ${appointmentTime.format('YYYY-MM-DD HH:mm')}`);

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment: {
        id: appointment._id,
        counselor: counselor.firstName + ' ' + counselor.lastName,
        scheduledDate: appointment.scheduledDate,
        location: appointment.location,
        status: appointment.status
      }
    });
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({ message: 'Failed to book appointment' });
  }
});

// Get user's appointments
router.get('/my-appointments', auth, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    const query = { studentId: req.user._id };
    if (status) {
      query.status = status;
    }

    const appointments = await Appointment.find(query)
      .populate('counselorId', 'firstName lastName department')
      .sort({ scheduledDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Appointment.countDocuments(query);

    res.json({
      appointments,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Failed to get appointments' });
  }
});

// Get specific appointment
router.get('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const appointment = await Appointment.findOne({
      _id: id,
      studentId: req.user._id
    }).populate('counselorId', 'firstName lastName department email phone');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.json({ appointment });
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({ message: 'Failed to get appointment' });
  }
});

// Cancel appointment
router.put('/:id/cancel', auth, [
  body('reason').optional().isString()
], async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const appointment = await Appointment.findOne({
      _id: id,
      studentId: req.user._id,
      status: { $in: ['scheduled', 'confirmed'] }
    });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found or cannot be cancelled' });
    }

    // Check if appointment is in the future
    if (moment(appointment.scheduledDate).isBefore(moment())) {
      return res.status(400).json({ message: 'Cannot cancel past appointments' });
    }

    appointment.status = 'cancelled';
    appointment.cancellationReason = reason;
    appointment.cancelledBy = 'student';
    appointment.cancelledAt = new Date();

    await appointment.save();

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Failed to cancel appointment' });
  }
});

// Reschedule appointment
router.put('/:id/reschedule', auth, [
  body('newDate').isISO8601().withMessage('Valid new date is required')
], async (req, res) => {
  try {
    const { id } = req.params;
    const { newDate } = req.body;

    const appointment = await Appointment.findOne({
      _id: id,
      studentId: req.user._id,
      status: { $in: ['scheduled', 'confirmed'] }
    });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found or cannot be rescheduled' });
    }

    // Check if new time is available
    const newAppointmentTime = moment(newDate);
    const existingAppointment = await Appointment.findOne({
      counselorId: appointment.counselorId,
      scheduledDate: {
        $gte: newAppointmentTime.startOf('hour').toDate(),
        $lt: newAppointmentTime.endOf('hour').toDate()
      },
      status: { $in: ['scheduled', 'confirmed', 'in-progress'] },
      _id: { $ne: appointment._id }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'New time slot is already booked' });
    }

    appointment.scheduledDate = newAppointmentTime.toDate();
    await appointment.save();

    res.json({ 
      message: 'Appointment rescheduled successfully',
      newDate: appointment.scheduledDate
    });
  } catch (error) {
    console.error('Reschedule appointment error:', error);
    res.status(500).json({ message: 'Failed to reschedule appointment' });
  }
});

// Counselor routes
// Get counselor's appointments
router.get('/counselor/my-appointments', counselorAuth, async (req, res) => {
  try {
    const { status, date, page = 1, limit = 10 } = req.query;
    
    const query = { counselorId: req.user._id };
    if (status) {
      query.status = status;
    }
    if (date) {
      const startDate = moment(date).startOf('day');
      const endDate = moment(date).endOf('day');
      query.scheduledDate = {
        $gte: startDate.toDate(),
        $lte: endDate.toDate()
      };
    }

    const appointments = await Appointment.find(query)
      .populate('studentId', 'firstName lastName studentId department yearOfStudy')
      .sort({ scheduledDate: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Appointment.countDocuments(query);

    res.json({
      appointments,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get counselor appointments error:', error);
    res.status(500).json({ message: 'Failed to get appointments' });
  }
});

// Update appointment status (counselor)
router.put('/:id/status', counselorAuth, [
  body('status').isIn(['confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'])
    .withMessage('Invalid status'),
  body('notes').optional().isString()
], async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const appointment = await Appointment.findOne({
      _id: id,
      counselorId: req.user._id
    });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    appointment.status = status;
    if (notes) {
      appointment.notes.counselor = notes;
    }

    if (status === 'completed') {
      appointment.endedAt = new Date();
    }

    await appointment.save();

    res.json({ 
      message: 'Appointment status updated successfully',
      appointment: {
        id: appointment._id,
        status: appointment.status,
        scheduledDate: appointment.scheduledDate
      }
    });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Failed to update appointment status' });
  }
});

// Add session notes (counselor)
router.put('/:id/notes', counselorAuth, [
  body('sessionNotes').notEmpty().withMessage('Session notes are required')
], async (req, res) => {
  try {
    const { id } = req.params;
    const { sessionNotes, followUpRequired, followUpDate } = req.body;

    const appointment = await Appointment.findOne({
      _id: id,
      counselorId: req.user._id
    });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    appointment.notes.session = sessionNotes;
    appointment.followUpRequired = followUpRequired || false;
    if (followUpDate) {
      appointment.followUpDate = new Date(followUpDate);
    }

    await appointment.save();

    res.json({ message: 'Session notes added successfully' });
  } catch (error) {
    console.error('Add session notes error:', error);
    res.status(500).json({ message: 'Failed to add session notes' });
  }
});

module.exports = router;
