const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other', 'prefer-not-to-say']
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  yearOfStudy: {
    type: String,
    required: function() {
      return this.role === 'student';
    },
    enum: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post Graduate', 'PhD']
  },
  preferredLanguage: {
    type: String,
    default: 'en',
    enum: ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'mr', 'pa', 'ur']
  },
  role: {
    type: String,
    default: 'student',
    enum: ['student', 'counselor', 'admin', 'peer_supporter']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  profilePicture: {
    type: String
  },
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  privacySettings: {
    showInPeerSupport: {
      type: Boolean,
      default: true
    },
    allowDirectMessages: {
      type: Boolean,
      default: true
    },
    shareAnalytics: {
      type: Boolean,
      default: true
    }
  },
  mentalHealthHistory: {
    hasPreviousCounseling: {
      type: Boolean,
      default: false
    },
    currentMedications: [String],
    knownConditions: [String],
    emergencyContacts: [{
      name: String,
      phone: String,
      relationship: String
    }]
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Get public profile (without sensitive data)
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.mentalHealthHistory;
  delete userObject.emergencyContact;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);
