import React from 'react';
import { ArrowLeft, Heart, MessageCircle, Share, Flag, MoreVertical } from 'lucide-react';

function ForumPostPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-lg hover:bg-neutral-100">
          <ArrowLeft className="h-5 w-5 text-neutral-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Feeling overwhelmed with studies</h1>
          <p className="text-neutral-600">Posted by Rajesh Kumar • 2 hours ago</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-medium text-primary-600">R</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-medium text-neutral-900">Rajesh Kumar</h3>
                  <span className="text-xs text-neutral-500">Computer Science • 3rd Year</span>
                </div>
                <p className="text-sm text-neutral-500">2 hours ago</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-neutral-100">
                <MoreVertical className="h-5 w-5 text-neutral-600" />
              </button>
            </div>

            <div className="prose max-w-none">
              <p>
                I've been feeling really overwhelmed with my studies lately. The pressure is getting to me and I don't know how to cope. 
                Has anyone else felt this way? I'm in my 3rd year of Computer Science and the workload just seems to be increasing 
                every semester.
              </p>
              
              <p>
                I'm struggling to balance assignments, projects, and exam preparation. It feels like there's never enough time, 
                and I'm constantly worried about falling behind. My sleep schedule is completely messed up, and I'm not sure 
                if I'm studying effectively anymore.
              </p>
              
              <p>
                I would really appreciate any advice or tips from fellow students who have been through similar situations. 
                How do you manage your time? What strategies work best for you when you're feeling overwhelmed?
              </p>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-neutral-200">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-neutral-600 hover:text-danger-600">
                  <Heart className="h-5 w-5" />
                  <span>5</span>
                </button>
                <button className="flex items-center space-x-2 text-neutral-600 hover:text-primary-600">
                  <MessageCircle className="h-5 w-5" />
                  <span>3</span>
                </button>
                <button className="flex items-center space-x-2 text-neutral-600 hover:text-success-600">
                  <Share className="h-5 w-5" />
                  <span>Share</span>
                </button>
              </div>
              <button className="flex items-center space-x-2 text-neutral-600 hover:text-warning-600">
                <Flag className="h-5 w-5" />
                <span>Report</span>
              </button>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Comments (3)</h3>
            <div className="space-y-4">
              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-success-600">P</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-neutral-900">Priya Sharma</h4>
                      <span className="text-xs text-neutral-500">1 hour ago</span>
                    </div>
                    <p className="text-sm text-neutral-700">
                      I completely understand what you're going through! I was in the same situation last semester. 
                      What helped me was creating a detailed study schedule and breaking down large tasks into smaller, 
                      manageable chunks. Also, don't forget to take breaks - they're not a waste of time!
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-warning-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-warning-600">A</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-neutral-900">Arun Nair</h4>
                      <span className="text-xs text-neutral-500">30 minutes ago</span>
                    </div>
                    <p className="text-sm text-neutral-700">
                      Have you tried the Pomodoro Technique? It's been a game-changer for me. Study for 25 minutes, 
                      then take a 5-minute break. After 4 cycles, take a longer break. It helps maintain focus 
                      and prevents burnout.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-info-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-info-600">S</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-neutral-900">Sneha Patel</h4>
                      <span className="text-xs text-neutral-500">15 minutes ago</span>
                    </div>
                    <p className="text-sm text-neutral-700">
                      Don't hesitate to reach out to your professors or academic advisors. They're there to help! 
                      Also, consider joining study groups - sometimes studying with others can make the workload 
                      feel more manageable and less isolating.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="card">
                <h4 className="font-medium text-neutral-900 mb-3">Add a Comment</h4>
                <textarea
                  placeholder="Share your thoughts and advice..."
                  className="form-textarea w-full h-24 mb-3"
                />
                <button className="btn-primary">Post Comment</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Related Posts</h3>
            <div className="space-y-3">
              <div className="p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <h4 className="font-medium text-neutral-900 text-sm mb-1">Study stress management tips</h4>
                <p className="text-xs text-neutral-500">5 comments • 2 hours ago</p>
              </div>
              <div className="p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <h4 className="font-medium text-neutral-900 text-sm mb-1">Time management for students</h4>
                <p className="text-xs text-neutral-500">8 comments • 1 day ago</p>
              </div>
              <div className="p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                <h4 className="font-medium text-neutral-900 text-sm mb-1">Dealing with academic pressure</h4>
                <p className="text-xs text-neutral-500">12 comments • 2 days ago</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded-full">#studystress</span>
              <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded-full">#academic</span>
              <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded-full">#overwhelmed</span>
              <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded-full">#timemanagement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForumPostPage;
