import React from 'react';
import { Users, Plus, MessageCircle, Heart, Share } from 'lucide-react';

function ForumPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-success-100 rounded-lg">
            <Users className="h-6 w-6 text-success-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Peer Support Forum</h1>
            <p className="text-neutral-600">Connect with fellow students and share experiences</p>
          </div>
        </div>
        <button className="btn-primary inline-flex items-center px-4 py-2">
          <Plus className="mr-2 h-4 w-4" />
          Create Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="card">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-600">R</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium text-neutral-900">Rajesh Kumar</h3>
                  <span className="text-xs text-neutral-500">2 hours ago</span>
                </div>
                <h4 className="font-medium text-neutral-900 mb-2">Feeling overwhelmed with studies</h4>
                <p className="text-sm text-neutral-600 mb-3">
                  I've been feeling really overwhelmed with my studies lately. The pressure is getting to me and I don't know how to cope. Has anyone else felt this way?
                </p>
                <div className="flex items-center space-x-4 text-sm text-neutral-500">
                  <button className="flex items-center hover:text-danger-600">
                    <Heart className="h-4 w-4 mr-1" />
                    5
                  </button>
                  <button className="flex items-center hover:text-primary-600">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    3
                  </button>
                  <button className="flex items-center hover:text-success-600">
                    <Share className="h-4 w-4 mr-1" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-success-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-success-600">P</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium text-neutral-900">Priya Sharma</h3>
                  <span className="text-xs text-neutral-500">1 day ago</span>
                </div>
                <h4 className="font-medium text-neutral-900 mb-2">Success story: How I overcame anxiety</h4>
                <p className="text-sm text-neutral-600 mb-3">
                  I wanted to share my journey of overcoming anxiety. It wasn't easy, but with the right support and techniques, I was able to manage it effectively...
                </p>
                <div className="flex items-center space-x-4 text-sm text-neutral-500">
                  <button className="flex items-center hover:text-danger-600">
                    <Heart className="h-4 w-4 mr-1" />
                    12
                  </button>
                  <button className="flex items-center hover:text-primary-600">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    7
                  </button>
                  <button className="flex items-center hover:text-success-600">
                    <Share className="h-4 w-4 mr-1" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Categories</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 text-sm">
                General Discussion
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 text-sm">
                Anxiety Support
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 text-sm">
                Academic Stress
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 text-sm">
                Success Stories
              </button>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Trending Topics</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>#studystress</span>
                <span className="text-neutral-500">15 posts</span>
              </div>
              <div className="flex justify-between">
                <span>#anxiety</span>
                <span className="text-neutral-500">23 posts</span>
              </div>
              <div className="flex justify-between">
                <span>#mindfulness</span>
                <span className="text-neutral-500">8 posts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForumPage;
