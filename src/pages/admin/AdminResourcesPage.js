import React from 'react';
import { BookOpen, Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';

function AdminResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-warning-100 rounded-lg">
            <BookOpen className="h-6 w-6 text-warning-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Resource Management</h1>
            <p className="text-neutral-600">Manage mental health resources and content</p>
          </div>
        </div>
        <button className="btn-primary inline-flex items-center px-4 py-2">
          <Plus className="mr-2 h-4 w-4" />
          Add Resource
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search resources..."
              className="form-input pl-10 w-full"
            />
          </div>
        </div>
        <button className="btn-outline inline-flex items-center px-4 py-2">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card">
          <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-primary-600" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">Understanding Anxiety</h3>
          <p className="text-sm text-neutral-600 mb-4">
            A comprehensive guide to understanding anxiety and its impact on student life.
          </p>
          <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
            <span>Article</span>
            <span>English</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button className="text-primary-600 hover:text-primary-900">
                <Eye className="h-4 w-4" />
              </button>
              <button className="text-warning-600 hover:text-warning-900">
                <Edit className="h-4 w-4" />
              </button>
              <button className="text-danger-600 hover:text-danger-900">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <span className="px-2 py-1 text-xs bg-success-100 text-success-700 rounded-full">
              Published
            </span>
          </div>
        </div>

        <div className="card">
          <div className="aspect-video bg-gradient-to-br from-danger-100 to-danger-200 rounded-lg mb-4 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-danger-600" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">5-Minute Breathing Exercise</h3>
          <p className="text-sm text-neutral-600 mb-4">
            A quick and effective breathing exercise to reduce stress and anxiety.
          </p>
          <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
            <span>Exercise</span>
            <span>English</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button className="text-primary-600 hover:text-primary-900">
                <Eye className="h-4 w-4" />
              </button>
              <button className="text-warning-600 hover:text-warning-900">
                <Edit className="h-4 w-4" />
              </button>
              <button className="text-danger-600 hover:text-danger-900">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <span className="px-2 py-1 text-xs bg-success-100 text-success-700 rounded-full">
              Published
            </span>
          </div>
        </div>

        <div className="card">
          <div className="aspect-video bg-gradient-to-br from-success-100 to-success-200 rounded-lg mb-4 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-success-600" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">Managing Academic Stress</h3>
          <p className="text-sm text-neutral-600 mb-4">
            Practical strategies for dealing with academic pressure and stress.
          </p>
          <div className="flex items-center justify-between text-sm text-neutral-500 mb-4">
            <span>Article</span>
            <span>English</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button className="text-primary-600 hover:text-primary-900">
                <Eye className="h-4 w-4" />
              </button>
              <button className="text-warning-600 hover:text-warning-900">
                <Edit className="h-4 w-4" />
              </button>
              <button className="text-danger-600 hover:text-danger-900">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <span className="px-2 py-1 text-xs bg-warning-100 text-warning-700 rounded-full">
              Draft
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminResourcesPage;
