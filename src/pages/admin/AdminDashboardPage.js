import React from 'react';
import { BarChart3, Users, MessageCircle, Calendar, TrendingUp, Activity } from 'lucide-react';

function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-primary-100 rounded-lg">
          <BarChart3 className="h-6 w-6 text-primary-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-600">Overview of platform usage and mental health trends</p>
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
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Mental Health Trends</h2>
          <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center">
            <p className="text-neutral-500">Chart placeholder</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">User Engagement</h2>
          <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center">
            <p className="text-neutral-500">Chart placeholder</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">New user registered</p>
                <p className="text-xs text-neutral-500">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-warning-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">High-risk screening detected</p>
                <p className="text-xs text-neutral-500">15 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">New resource uploaded</p>
                <p className="text-xs text-neutral-500">1 hour ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">System Health</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>CPU Usage</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-success-500 h-2 rounded-full" style={{width: '45%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Memory Usage</span>
                <span>60%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-warning-500 h-2 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Database</span>
                <span>Healthy</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-success-500 h-2 rounded-full" style={{width: '100%'}}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full btn-primary text-left">
              Generate Report
            </button>
            <button className="w-full btn-outline text-left">
              View Analytics
            </button>
            <button className="w-full btn-outline text-left">
              Manage Users
            </button>
            <button className="w-full btn-outline text-left">
              System Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
