const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  counselorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  appointmentType: {
    type: String,
    required: true,
    enum: ['individual', 'group', 'emergency', 'follow-up', 'screening']
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    default: 60, // in minutes
    required: true
  },
  status: {
    type: String,
    default: 'scheduled',
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show']
  },
  location: {
    type: String,
    required: true,
    enum: ['counseling-center', 'online', 'phone', 'other']
  },
  meetingLink: {
    type: String
  },
  reason: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    default: 'normal',
    enum: ['low', 'normal', 'high', 'urgent', 'emergency']
  },
  notes: {
    student: String,
    counselor: String,
    session: String
  },
  screeningResults: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Screening'
  },
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: {
    type: Date
  },
  reminderSent: {
    type: Boolean,
    default: false
  },
  reminderSentAt: {
    type: Date
  },
  cancellationReason: {
    type: String
  },
  cancelledBy: {
    type: String,
    enum: ['student', 'counselor', 'admin', 'system']
  },
  cancelledAt: {
    type: Date
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  emergencyContact: {
    name: String,
    phone: String,
    notified: Boolean
  }
}, {
  timestamps: true
});

// Check if appointment is upcoming
appointmentSchema.methods.isUpcoming = function() {
  return this.scheduledDate > new Date() && this.status === 'scheduled';
};

// Check if appointment is overdue
appointmentSchema.methods.isOverdue = function() {
  return this.scheduledDate < new Date() && ['scheduled', 'confirmed'].includes(this.status);
};

// Get appointment summary for analytics
appointmentSchema.methods.getAnalyticsSummary = function() {
  return {
    appointmentId: this._id,
    type: this.appointmentType,
    status: this.status,
    priority: this.priority,
    location: this.location,
    duration: this.duration,
    isAnonymous: this.isAnonymous,
    hasFollowUp: this.followUpRequired,
    isOverdue: this.isOverdue(),
    scheduledDate: this.scheduledDate
  };
};

// Pre-save middleware to set priority based on reason
appointmentSchema.pre('save', function(next) {
  if (this.isModified('reason')) {
    const urgentKeywords = ['suicide', 'self-harm', 'emergency', 'crisis', 'urgent'];
    const highKeywords = ['anxiety', 'panic', 'depression', 'stress', 'overwhelmed'];
    
    const reasonLower = this.reason.toLowerCase();
    
    if (urgentKeywords.some(keyword => reasonLower.includes(keyword))) {
      this.priority = 'urgent';
    } else if (highKeywords.some(keyword => reasonLower.includes(keyword))) {
      this.priority = 'high';
    }
  }
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
