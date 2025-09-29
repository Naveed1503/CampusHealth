const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const ChatSession = require('../models/ChatSession');
const Screening = require('../models/Screening');
const Appointment = require('../models/Appointment');
const Resource = require('../models/Resource');
const ForumPost = require('../models/ForumPost');
const { adminAuth } = require('../middleware/auth');
const moment = require('moment');

const router = express.Router();

// Get dashboard overview
router.get('/dashboard/overview', adminAuth, async (req, res) => {
  try {
    const { timeframe = 'month' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      case 'year':
        dateFilter = moment().subtract(1, 'year');
        break;
      default:
        dateFilter = moment().subtract(1, 'month');
    }

    // User statistics
    const totalUsers = await User.countDocuments({ isActive: true });
    const newUsers = await User.countDocuments({
      isActive: true,
      createdAt: { $gte: dateFilter.toDate() }
    });
    const userRoleStats = await User.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    // Chat session statistics
    const totalChatSessions = await ChatSession.countDocuments();
    const activeChatSessions = await ChatSession.countDocuments({ status: 'active' });
    const escalatedSessions = await ChatSession.countDocuments({
      escalationLevel: { $in: ['urgent', 'emergency'] }
    });

    // Screening statistics
    const totalScreenings = await Screening.countDocuments();
    const recentScreenings = await Screening.countDocuments({
      createdAt: { $gte: dateFilter.toDate() }
    });
    const screeningSeverityStats = await Screening.aggregate([
      { $group: { _id: '$severity', count: { $sum: 1 } } }
    ]);

    // Appointment statistics
    const totalAppointments = await Appointment.countDocuments();
    const upcomingAppointments = await Appointment.countDocuments({
      scheduledDate: { $gte: new Date() },
      status: { $in: ['scheduled', 'confirmed'] }
    });
    const appointmentStatusStats = await Appointment.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Resource statistics
    const totalResources = await Resource.countDocuments({ isActive: true });
    const resourceViews = await Resource.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: '$viewCount' } } }
    ]);

    // Forum statistics
    const totalForumPosts = await ForumPost.countDocuments({ status: 'active' });
    const forumEngagement = await ForumPost.aggregate([
      { $match: { status: 'active' } },
      { $group: { 
        _id: null, 
        totalViews: { $sum: '$views' },
        totalLikes: { $sum: { $size: '$likes' } },
        totalComments: { $sum: { $size: '$comments' } }
      }}
    ]);

    res.json({
      users: {
        total: totalUsers,
        new: newUsers,
        byRole: userRoleStats
      },
      chatSessions: {
        total: totalChatSessions,
        active: activeChatSessions,
        escalated: escalatedSessions
      },
      screenings: {
        total: totalScreenings,
        recent: recentScreenings,
        bySeverity: screeningSeverityStats
      },
      appointments: {
        total: totalAppointments,
        upcoming: upcomingAppointments,
        byStatus: appointmentStatusStats
      },
      resources: {
        total: totalResources,
        totalViews: resourceViews[0]?.total || 0
      },
      forum: {
        totalPosts: totalForumPosts,
        engagement: forumEngagement[0] || { totalViews: 0, totalLikes: 0, totalComments: 0 }
      },
      timeframe
    });
  } catch (error) {
    console.error('Get dashboard overview error:', error);
    res.status(500).json({ message: 'Failed to get dashboard overview' });
  }
});

// Get user analytics
router.get('/analytics/users', adminAuth, async (req, res) => {
  try {
    const { timeframe = 'month', groupBy = 'day' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      case 'year':
        dateFilter = moment().subtract(1, 'year');
        break;
      default:
        dateFilter = moment().subtract(1, 'month');
    }

    // User registration trends
    let groupFormat;
    switch (groupBy) {
      case 'hour':
        groupFormat = '%Y-%m-%d %H:00:00';
        break;
      case 'day':
        groupFormat = '%Y-%m-%d';
        break;
      case 'week':
        groupFormat = '%Y-%U';
        break;
      case 'month':
        groupFormat = '%Y-%m';
        break;
      default:
        groupFormat = '%Y-%m-%d';
    }

    const registrationTrends = await User.aggregate([
      { $match: { createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: { $dateToString: { format: groupFormat, date: '$createdAt' } },
        count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);

    // User demographics
    const departmentStats = await User.aggregate([
      { $match: { isActive: true, role: 'student' } },
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const yearOfStudyStats = await User.aggregate([
      { $match: { isActive: true, role: 'student' } },
      { $group: { _id: '$yearOfStudy', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const languageStats = await User.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$preferredLanguage', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // User activity
    const activeUsers = await User.countDocuments({
      isActive: true,
      lastLogin: { $gte: dateFilter.toDate() }
    });

    res.json({
      registrationTrends,
      demographics: {
        byDepartment: departmentStats,
        byYearOfStudy: yearOfStudyStats,
        byLanguage: languageStats
      },
      activity: {
        activeUsers,
        totalUsers: await User.countDocuments({ isActive: true })
      },
      timeframe,
      groupBy
    });
  } catch (error) {
    console.error('Get user analytics error:', error);
    res.status(500).json({ message: 'Failed to get user analytics' });
  }
});

// Get mental health analytics
router.get('/analytics/mental-health', adminAuth, async (req, res) => {
  try {
    const { timeframe = 'month' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      case 'year':
        dateFilter = moment().subtract(1, 'year');
        break;
      default:
        dateFilter = moment().subtract(1, 'month');
    }

    // Screening trends
    const screeningTrends = await Screening.aggregate([
      { $match: { createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: { 
          date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          type: '$type'
        },
        count: { $sum: 1 },
        avgScore: { $avg: '$totalScore' }
      }},
      { $sort: { '_id.date': 1 } }
    ]);

    // Severity distribution
    const severityDistribution = await Screening.aggregate([
      { $match: { createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: { type: '$type', severity: '$severity' },
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } }
    ]);

    // Risk indicators
    const highRiskScreenings = await Screening.countDocuments({
      severity: { $in: ['moderately-severe', 'severe'] },
      createdAt: { $gte: dateFilter.toDate() }
    });

    const emergencyEscalations = await ChatSession.countDocuments({
      escalationLevel: 'emergency',
      createdAt: { $gte: dateFilter.toDate() }
    });

    // Follow-up requirements
    const followUpRequired = await Screening.countDocuments({
      followUpRequired: true,
      createdAt: { $gte: dateFilter.toDate() }
    });

    res.json({
      screeningTrends,
      severityDistribution,
      riskIndicators: {
        highRiskScreenings,
        emergencyEscalations,
        followUpRequired
      },
      timeframe
    });
  } catch (error) {
    console.error('Get mental health analytics error:', error);
    res.status(500).json({ message: 'Failed to get mental health analytics' });
  }
});

// Get engagement analytics
router.get('/analytics/engagement', adminAuth, async (req, res) => {
  try {
    const { timeframe = 'month' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      case 'year':
        dateFilter = moment().subtract(1, 'year');
        break;
      default:
        dateFilter = moment().subtract(1, 'month');
    }

    // Chat session engagement
    const chatEngagement = await ChatSession.aggregate([
      { $match: { createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: null,
        totalSessions: { $sum: 1 },
        avgDuration: { $avg: { $subtract: ['$endedAt', '$startedAt'] } },
        avgMessages: { $avg: { $size: '$messages' } },
        escalatedSessions: { 
          $sum: { 
            $cond: [{ $ne: ['$escalationLevel', 'none'] }, 1, 0] 
          } 
        }
      }}
    ]);

    // Resource engagement
    const resourceEngagement = await Resource.aggregate([
      { $match: { isActive: true, createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: null,
        totalViews: { $sum: '$viewCount' },
        totalLikes: { $sum: '$likeCount' },
        totalShares: { $sum: '$shareCount' },
        avgRating: { $avg: '$rating.average' }
      }}
    ]);

    // Forum engagement
    const forumEngagement = await ForumPost.aggregate([
      { $match: { status: 'active', createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: null,
        totalPosts: { $sum: 1 },
        totalViews: { $sum: '$views' },
        totalLikes: { $sum: { $size: '$likes' } },
        totalComments: { $sum: { $size: '$comments' } }
      }}
    ]);

    // Appointment engagement
    const appointmentEngagement = await Appointment.aggregate([
      { $match: { createdAt: { $gte: dateFilter.toDate() } } },
      { $group: { 
        _id: null,
        totalAppointments: { $sum: 1 },
        completedAppointments: { 
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } 
        },
        cancelledAppointments: { 
          $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] } 
        }
      }}
    ]);

    res.json({
      chat: chatEngagement[0] || {},
      resources: resourceEngagement[0] || {},
      forum: forumEngagement[0] || {},
      appointments: appointmentEngagement[0] || {},
      timeframe
    });
  } catch (error) {
    console.error('Get engagement analytics error:', error);
    res.status(500).json({ message: 'Failed to get engagement analytics' });
  }
});

// Get system health metrics
router.get('/analytics/system-health', adminAuth, async (req, res) => {
  try {
    // Database connection status
    const dbStatus = 'connected'; // In a real app, check actual DB connection

    // Recent errors (this would come from a logging system)
    const recentErrors = 0; // Placeholder

    // Performance metrics
    const avgResponseTime = 150; // Placeholder - would come from monitoring

    // Storage usage
    const storageUsage = {
      database: '2.5 GB',
      files: '500 MB',
      total: '3.0 GB'
    };

    // Active sessions
    const activeSessions = await ChatSession.countDocuments({ status: 'active' });

    // System load
    const systemLoad = {
      cpu: '45%',
      memory: '60%',
      disk: '70%'
    };

    res.json({
      database: dbStatus,
      recentErrors,
      performance: {
        avgResponseTime: `${avgResponseTime}ms`
      },
      storage: storageUsage,
      activeSessions,
      systemLoad
    });
  } catch (error) {
    console.error('Get system health error:', error);
    res.status(500).json({ message: 'Failed to get system health metrics' });
  }
});

// Get reports
router.get('/reports/generate', adminAuth, async (req, res) => {
  try {
    const { type, startDate, endDate, format = 'json' } = req.query;

    if (!type || !startDate || !endDate) {
      return res.status(400).json({ 
        message: 'Report type, start date, and end date are required' 
      });
    }

    const start = moment(startDate).startOf('day');
    const end = moment(endDate).endOf('day');

    let reportData = {};

    switch (type) {
      case 'user-activity':
        reportData = await generateUserActivityReport(start, end);
        break;
      case 'mental-health-trends':
        reportData = await generateMentalHealthTrendsReport(start, end);
        break;
      case 'resource-usage':
        reportData = await generateResourceUsageReport(start, end);
        break;
      case 'appointment-summary':
        reportData = await generateAppointmentSummaryReport(start, end);
        break;
      default:
        return res.status(400).json({ message: 'Invalid report type' });
    }

    res.json({
      reportType: type,
      startDate: start.toDate(),
      endDate: end.toDate(),
      generatedAt: new Date(),
      data: reportData
    });
  } catch (error) {
    console.error('Generate report error:', error);
    res.status(500).json({ message: 'Failed to generate report' });
  }
});

// Helper functions for reports
async function generateUserActivityReport(startDate, endDate) {
  const newUsers = await User.countDocuments({
    createdAt: { $gte: startDate.toDate(), $lte: endDate.toDate() }
  });

  const activeUsers = await User.countDocuments({
    lastLogin: { $gte: startDate.toDate(), $lte: endDate.toDate() }
  });

  const userEngagement = await ChatSession.aggregate([
    { $match: { createdAt: { $gte: startDate.toDate(), $lte: endDate.toDate() } } },
    { $group: { 
      _id: '$userId',
      sessionCount: { $sum: 1 },
      totalMessages: { $sum: { $size: '$messages' } }
    }},
    { $group: { 
      _id: null,
      avgSessionsPerUser: { $avg: '$sessionCount' },
      avgMessagesPerUser: { $avg: '$totalMessages' }
    }}
  ]);

  return {
    newUsers,
    activeUsers,
    engagement: userEngagement[0] || {}
  };
}

async function generateMentalHealthTrendsReport(startDate, endDate) {
  const screenings = await Screening.find({
    createdAt: { $gte: startDate.toDate(), $lte: endDate.toDate() }
  });

  const severityBreakdown = screenings.reduce((acc, screening) => {
    acc[screening.severity] = (acc[screening.severity] || 0) + 1;
    return acc;
  }, {});

  const typeBreakdown = screenings.reduce((acc, screening) => {
    acc[screening.type] = (acc[screening.type] || 0) + 1;
    return acc;
  }, {});

  return {
    totalScreenings: screenings.length,
    severityBreakdown,
    typeBreakdown,
    avgScore: screenings.reduce((sum, s) => sum + s.totalScore, 0) / screenings.length || 0
  };
}

async function generateResourceUsageReport(startDate, endDate) {
  const resources = await Resource.find({
    isActive: true,
    createdAt: { $gte: startDate.toDate(), $lte: endDate.toDate() }
  });

  const categoryBreakdown = resources.reduce((acc, resource) => {
    acc[resource.category] = (acc[resource.category] || 0) + 1;
    return acc;
  }, {});

  const totalViews = resources.reduce((sum, resource) => sum + resource.viewCount, 0);
  const totalLikes = resources.reduce((sum, resource) => sum + resource.likeCount, 0);

  return {
    totalResources: resources.length,
    categoryBreakdown,
    totalViews,
    totalLikes,
    avgRating: resources.reduce((sum, r) => sum + r.rating.average, 0) / resources.length || 0
  };
}

async function generateAppointmentSummaryReport(startDate, endDate) {
  const appointments = await Appointment.find({
    scheduledDate: { $gte: startDate.toDate(), $lte: endDate.toDate() }
  });

  const statusBreakdown = appointments.reduce((acc, appointment) => {
    acc[appointment.status] = (acc[appointment.status] || 0) + 1;
    return acc;
  }, {});

  const typeBreakdown = appointments.reduce((acc, appointment) => {
    acc[appointment.appointmentType] = (acc[appointment.appointmentType] || 0) + 1;
    return acc;
  }, {});

  return {
    totalAppointments: appointments.length,
    statusBreakdown,
    typeBreakdown,
    completionRate: (statusBreakdown.completed || 0) / appointments.length * 100 || 0
  };
}

module.exports = router;
