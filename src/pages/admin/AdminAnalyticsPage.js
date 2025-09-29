import React from 'react';
import { BarChart3, TrendingUp, Users, MessageCircle, Calendar, Activity } from 'lucide-react';

function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-primary-100 rounded-lg">
          <BarChart3 className="h-6 w-6 text-primary-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Analytics</h1>
          <p className="text-neutral-600">Comprehensive insights and reporting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Total Users</p>
              <p className="text-2xl font-bold text-neutral-900">1,234</p>
              <p className="text-xs text-success-600">+12% this month</p>
            </div>
            <Users className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Active Sessions</p>
              <p className="text-2xl font-bold text-neutral-900">45</p>
              <p className="text-xs text-warning-600">+3 today</p>
            </div>
            <MessageCircle className="h-8 w-8 text-success-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Appointments</p>
              <p className="text-2xl font-bold text-neutral-900">89</p>
              <p className="text-xs text-info-600">+7 this week</p>
            </div>
            <Calendar className="h-8 w-8 text-warning-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Screenings</p>
              <p className="text-2xl font-bold text-neutral-900">156</p>
              <p className="text-xs text-danger-600">+15 this week</p>
            </div>
            <Activity className="h-8 w-8 text-danger-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">User Registration Trends</h2>
          <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center">
            <p className="text-neutral-500">Chart placeholder</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Mental Health Trends</h2>
          <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center">
            <p className="text-neutral-500">Chart placeholder</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Top Departments</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Computer Science</span>
              <span className="text-sm font-medium text-neutral-900">234</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Psychology</span>
              <span className="text-sm font-medium text-neutral-900">189</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Engineering</span>
              <span className="text-sm font-medium text-neutral-900">156</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Medicine</span>
              <span className="text-sm font-medium text-neutral-900">123</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Language Distribution</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">English</span>
              <span className="text-sm font-medium text-neutral-900">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Hindi</span>
              <span className="text-sm font-medium text-neutral-900">25%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Tamil</span>
              <span className="text-sm font-medium text-neutral-900">15%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Others</span>
              <span className="text-sm font-medium text-neutral-900">15%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Severity Distribution</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Minimal</span>
              <span className="text-sm font-medium text-neutral-900">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Mild</span>
              <span className="text-sm font-medium text-neutral-900">30%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Moderate</span>
              <span className="text-sm font-medium text-neutral-900">20%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Severe</span>
              <span className="text-sm font-medium text-neutral-900">5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalyticsPage;
