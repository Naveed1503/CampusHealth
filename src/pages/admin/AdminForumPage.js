import React from 'react';
import { Users, Search, Filter, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

function AdminForumPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-success-100 rounded-lg">
          <Users className="h-6 w-6 text-success-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Forum Management</h1>
          <p className="text-neutral-600">Moderate forum posts and manage community</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search posts..."
              className="form-input pl-10 w-full"
            />
          </div>
        </div>
        <button className="btn-outline inline-flex items-center px-4 py-2">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-warning-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-warning-600" />
            </div>
            <h3 className="font-semibold text-neutral-900">Pending Review</h3>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mb-2">12</p>
          <p className="text-sm text-neutral-600">Posts awaiting moderation</p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-success-600" />
            </div>
            <h3 className="font-semibold text-neutral-900">Approved</h3>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mb-2">1,234</p>
          <p className="text-sm text-neutral-600">Posts approved today</p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-danger-100 rounded-lg">
              <XCircle className="h-5 w-5 text-danger-600" />
            </div>
            <h3 className="font-semibold text-neutral-900">Rejected</h3>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mb-2">8</p>
          <p className="text-sm text-neutral-600">Posts rejected today</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Posts</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-4 p-4 border border-neutral-200 rounded-lg">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-600">R</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-medium text-neutral-900">Rajesh Kumar</h3>
                <span className="text-xs text-neutral-500">2 hours ago</span>
                <span className="px-2 py-1 text-xs bg-warning-100 text-warning-700 rounded-full">
                  Pending
                </span>
              </div>
              <h4 className="font-medium text-neutral-900 mb-2">Feeling overwhelmed with studies</h4>
              <p className="text-sm text-neutral-600 mb-3">
                I've been feeling really overwhelmed with my studies lately. The pressure is getting to me and I don't know how to cope. Has anyone else felt this way?
              </p>
              <div className="flex items-center space-x-4">
                <button className="btn-success text-sm px-3 py-1">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Approve
                </button>
                <button className="btn-danger text-sm px-3 py-1">
                  <XCircle className="h-4 w-4 mr-1" />
                  Reject
                </button>
                <button className="btn-outline text-sm px-3 py-1">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 border border-neutral-200 rounded-lg">
            <div className="w-10 h-10 bg-success-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-success-600">P</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="font-medium text-neutral-900">Priya Sharma</h3>
                <span className="text-xs text-neutral-500">1 day ago</span>
                <span className="px-2 py-1 text-xs bg-success-100 text-success-700 rounded-full">
                  Approved
                </span>
              </div>
              <h4 className="font-medium text-neutral-900 mb-2">Success story: How I overcame anxiety</h4>
              <p className="text-sm text-neutral-600 mb-3">
                I wanted to share my journey of overcoming anxiety. It wasn't easy, but with the right support and techniques, I was able to manage it effectively...
              </p>
              <div className="flex items-center space-x-4">
                <button className="btn-outline text-sm px-3 py-1">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminForumPage;
