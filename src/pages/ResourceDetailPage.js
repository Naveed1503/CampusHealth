import React from 'react';
import { ArrowLeft, Star, Eye, Heart, Share, BookOpen } from 'lucide-react';

function ResourceDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-lg hover:bg-neutral-100">
          <ArrowLeft className="h-5 w-5 text-neutral-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Understanding Anxiety</h1>
          <p className="text-neutral-600">A comprehensive guide to understanding anxiety and its impact on student life</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-6 flex items-center justify-center">
              <BookOpen className="h-16 w-16 text-primary-600" />
            </div>
            
            <div className="prose max-w-none">
              <h2>Understanding Anxiety: A Student's Guide</h2>
              <p>
                Anxiety is a normal human emotion that everyone experiences from time to time. 
                However, when anxiety becomes persistent, overwhelming, and interferes with daily activities, 
                it may be a sign of an anxiety disorder.
              </p>
              
              <h3>What is Anxiety?</h3>
              <p>
                Anxiety is your body's natural response to stress. It's a feeling of fear or apprehension 
                about what's to come. For students, this might be related to exams, presentations, 
                social situations, or future career prospects.
              </p>
              
              <h3>Common Symptoms</h3>
              <ul>
                <li>Feeling nervous, restless, or tense</li>
                <li>Having a sense of impending danger, panic, or doom</li>
                <li>Having an increased heart rate</li>
                <li>Breathing rapidly (hyperventilation)</li>
                <li>Sweating</li>
                <li>Trembling</li>
                <li>Feeling weak or tired</li>
                <li>Trouble concentrating or thinking about anything other than the present worry</li>
              </ul>
              
              <h3>Coping Strategies</h3>
              <p>
                There are several effective strategies you can use to manage anxiety:
              </p>
              <ol>
                <li><strong>Deep Breathing:</strong> Practice deep breathing exercises to calm your nervous system</li>
                <li><strong>Mindfulness:</strong> Engage in mindfulness meditation to stay present</li>
                <li><strong>Regular Exercise:</strong> Physical activity can help reduce anxiety symptoms</li>
                <li><strong>Healthy Sleep:</strong> Maintain a regular sleep schedule</li>
                <li><strong>Limit Caffeine:</strong> Reduce intake of caffeine and other stimulants</li>
                <li><strong>Seek Support:</strong> Talk to friends, family, or a counselor</li>
              </ol>
              
              <h3>When to Seek Help</h3>
              <p>
                If anxiety is significantly impacting your daily life, academic performance, or relationships, 
                it's important to seek professional help. Our campus counseling services are available 
                to provide support and guidance.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Resource Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-600">Type</span>
                <span className="font-medium">Article</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Category</span>
                <span className="font-medium">Anxiety</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Language</span>
                <span className="font-medium">English</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Duration</span>
                <span className="font-medium">10 minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Difficulty</span>
                <span className="font-medium">Beginner</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Author</span>
                <span className="font-medium">Dr. Sarah Smith</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Engagement</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">Views</span>
                <span className="text-sm font-medium flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  1,234
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">Likes</span>
                <span className="text-sm font-medium flex items-center">
                  <Heart className="h-4 w-4 mr-1" />
                  45
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">Rating</span>
                <span className="text-sm font-medium flex items-center">
                  <Star className="h-4 w-4 mr-1 text-warning-500" />
                  4.8/5
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-neutral-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary">
                <Heart className="mr-2 h-4 w-4" />
                Like Resource
              </button>
              <button className="w-full btn-outline">
                <Share className="mr-2 h-4 w-4" />
                Share Resource
              </button>
              <button className="w-full btn-outline">
                <Star className="mr-2 h-4 w-4" />
                Rate Resource
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourceDetailPage;
