import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  MessageCircle, 
  Heart, 
  Calendar, 
  BookOpen, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';

function DashboardPage() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const quickActions = [
    {
      title: 'Start Chat',
      description: 'Talk to our AI chatbot for instant support',
      icon: MessageCircle,
      href: '/app/chatbot',
      color: 'bg-primary-500',
      textColor: 'text-white'
    },
    {
      title: 'Take Screening',
      description: 'Assess your mental health with validated tools',
      icon: Heart,
      href: '/app/screening',
      color: 'bg-danger-500',
      textColor: 'text-white'
    },
    {
      title: 'Book Appointment',
      description: 'Schedule a session with a counselor',
      icon: Calendar,
      href: '/app/appointments',
      color: 'bg-success-500',
      textColor: 'text-white'
    },
    {
      title: 'Browse Resources',
      description: 'Access mental health resources and guides',
      icon: BookOpen,
      href: '/app/resources',
      color: 'bg-warning-500',
      textColor: 'text-white'
    }
  ];

  const stats = [
    {
      title: 'Chat Sessions',
      value: '0',
      change: 'No sessions yet',
      icon: MessageCircle,
      color: 'text-neutral-400'
    },
    {
      title: 'Screenings Taken',
      value: '0',
      change: 'No screenings yet',
      icon: Heart,
      color: 'text-neutral-400'
    },
    {
      title: 'Resources Viewed',
      value: '0',
      change: 'No resources viewed',
      icon: BookOpen,
      color: 'text-neutral-400'
    },
    {
      title: 'Forum Posts',
      value: '0',
      change: 'No posts yet',
      icon: Users,
      color: 'text-neutral-400'
    }
  ];

  const recentActivity = [];

  const upcomingAppointments = [];

  // If user is counselor, route them to counselor dashboard landing
  if (user?.role === 'counselor') {
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-success-600 to-primary-600 rounded-xl p-8 text-white">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-3">Welcome, {user?.firstName}</h1>
            <p className="text-primary-100 text-lg">Manage your appointments, view student screenings, and respond to messages.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/app/appointments" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-success-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Calendar className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">View Appointments</h3>
            <p className="text-sm text-neutral-600 text-center">Review and manage upcoming sessions</p>
          </Link>

          <Link to="/app/resources" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Share Resources</h3>
            <p className="text-sm text-neutral-600 text-center">Recommend helpful materials to students</p>
          </Link>

          <Link to="/app/activities" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-danger-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MessageCircle className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Activity Analysis</h3>
            <p className="text-sm text-neutral-600 text-center">Create activities and view results</p>
          </Link>

          <Link to="/app/forum" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Community</h3>
            <p className="text-sm text-neutral-600 text-center">Engage with peer support threads</p>
          </Link>
        </div>
      </div>
    );
  }

  // If user is admin, show admin landing shortcut (full admin pages already exist under /app/admin/*)
  if (user?.role === 'admin') {
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-8 text-white">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-3">Welcome, Administrator</h1>
            <p className="text-primary-100 text-lg">Quick access to system analytics, users and settings.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Link to="/app/admin/analytics" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Analytics</h3>
            <p className="text-sm text-neutral-600 text-center">View platform usage</p>
          </Link>

          <Link to="/app/admin/users" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-success-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Users className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Manage Users</h3>
            <p className="text-sm text-neutral-600 text-center">Roles, status and permissions</p>
          </Link>

          <Link to="/app/admin/resources" className="card-hover p-6 group block">
            <div className="w-14 h-14 bg-warning-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 text-center">Resources</h3>
            <p className="text-sm text-neutral-600 text-center">Curate and approve content</p>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-8 text-white">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-bold mb-3">
          Welcome back, {user?.firstName}!
        </h1>
          <p className="text-primary-100 text-lg">
          How are you feeling today? We're here to support your mental health journey.
        </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="w-full">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.href}
                className="card-hover p-6 text-center group block h-full"
              >
                <div className={`w-14 h-14 ${action.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`h-7 w-7 ${action.textColor}`} />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-3 text-lg">{action.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{action.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Your Activity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                      <p className="text-xs text-neutral-500">{stat.change}</p>
                    </div>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Upcoming Appointments</h2>
          <div className="space-y-6">
            {upcomingAppointments.length === 0 ? (
              <div className="card p-6 text-center">
                <div className="p-4 bg-neutral-100 rounded-full w-16 h-16 mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-neutral-400" />
                </div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">No Upcoming Appointments</h3>
                <p className="text-neutral-600 text-sm mb-4">
                  You don't have any scheduled appointments yet.
                </p>
                <Link
                  to="/app/appointments"
                  className="btn-primary inline-flex items-center px-4 py-2 text-sm"
                >
                  Book an Appointment
                </Link>
              </div>
            ) : (
              <>
            {upcomingAppointments.map((appointment, index) => (
              <div key={index} className="card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-neutral-900">{appointment.counselor}</h3>
                    <p className="text-sm text-neutral-600">{appointment.date}</p>
                    <p className="text-xs text-neutral-500">{appointment.type}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    appointment.status === 'confirmed' 
                      ? 'bg-success-100 text-success-700' 
                      : 'bg-warning-100 text-warning-700'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              </div>
            ))}
                <Link
                  to="/app/appointments"
              className="block text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View all appointments →
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Recent Activity</h2>
        <div className="card">
          {recentActivity.length === 0 ? (
            <div className="text-center py-8">
              <div className="p-4 bg-neutral-100 rounded-full w-16 h-16 mx-auto mb-4">
                <Clock className="h-8 w-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-medium text-neutral-900 mb-2">No Recent Activity</h3>
              <p className="text-neutral-600 text-sm">
                Your recent activities will appear here once you start using the platform.
              </p>
            </div>
          ) : (
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center space-x-4 py-2">
                  <div className={`p-2 rounded-lg bg-neutral-100`}>
                    <Icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">{activity.title}</p>
                    <p className="text-xs text-neutral-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </div>
      </div>

      {/* Mental Health Tips */}
      <div className="bg-gradient-to-r from-success-50 to-primary-50 rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Today's Mental Health Tip</h2>
        <div className="flex items-start space-x-6">
          <div className="p-3 bg-success-100 rounded-lg">
            <Heart className="h-6 w-6 text-success-600" />
          </div>
          <div>
            <h3 className="font-medium text-neutral-900 mb-2">Practice Gratitude</h3>
            <p className="text-neutral-600 text-sm">
              Take a moment to write down three things you're grateful for today. 
              This simple practice can help improve your mood and overall well-being.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
