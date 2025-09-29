import React, { useState } from 'react';
import { BookOpen, Search, Filter, Star, Eye, Heart, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedResource, setSelectedResource] = useState(null);
  const { t } = useLanguage();

  const resources = [
    {
      id: 1,
      title: 'Understanding Anxiety',
      description: 'A comprehensive guide to understanding anxiety and its impact on student life.',
      category: 'anxiety',
      views: 1200,
      likes: 45,
      rating: 4.8,
      color: 'primary',
      type: 'article'
    },
    {
      id: 2,
      title: '5-Minute Breathing Exercise',
      description: 'A quick and effective breathing exercise to reduce stress and anxiety.',
      category: 'stress',
      views: 856,
      likes: 32,
      rating: 4.9,
      color: 'danger',
      type: 'exercise'
    },
    {
      id: 3,
      title: 'Managing Academic Stress',
      description: 'Practical strategies for dealing with academic pressure and stress.',
      category: 'academic',
      views: 2100,
      likes: 78,
      rating: 4.7,
      color: 'success',
      type: 'guide'
    },
    {
      id: 4,
      title: 'Building Healthy Relationships',
      description: 'Tips for maintaining healthy relationships while managing mental health.',
      category: 'relationships',
      views: 950,
      likes: 28,
      rating: 4.6,
      color: 'warning',
      type: 'article'
    },
    {
      id: 5,
      title: 'Mindfulness Meditation Guide',
      description: 'Step-by-step guide to practicing mindfulness meditation.',
      category: 'mindfulness',
      views: 1500,
      likes: 65,
      rating: 4.8,
      color: 'info',
      type: 'guide'
    },
    {
      id: 6,
      title: 'Sleep Hygiene Tips',
      description: 'Essential tips for improving sleep quality and mental health.',
      category: 'wellness',
      views: 1800,
      likes: 52,
      rating: 4.7,
      color: 'secondary',
      type: 'tips'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'anxiety', label: 'Anxiety' },
    { value: 'stress', label: 'Stress' },
    { value: 'academic', label: 'Academic' },
    { value: 'relationships', label: 'Relationships' },
    { value: 'mindfulness', label: 'Mindfulness' },
    { value: 'wellness', label: 'Wellness' }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleResourceClick = (resource) => {
    console.log('Opening resource:', resource.title);
    
    // Create a detailed resource view
    const resourceDetails = {
      title: resource.title,
      description: resource.description,
      content: getResourceContent(resource.id),
      type: resource.type,
      category: resource.category,
      views: resource.views,
      likes: resource.likes,
      rating: resource.rating
    };
    
    // Show detailed resource modal
    setSelectedResource(resourceDetails);
  };

  const getResourceContent = (resourceId) => {
    const contentMap = {
      1: {
        sections: [
          {
            title: "What is Anxiety?",
            content: "Anxiety is a normal and often healthy emotion. However, when a person regularly feels disproportionate levels of anxiety, it might become a medical disorder. Anxiety disorders form a category of mental health diagnoses that lead to excessive nervousness, fear, apprehension, and worry."
          },
          {
            title: "Common Symptoms",
            content: "Physical symptoms may include rapid heartbeat, sweating, trembling, shortness of breath, and feeling tense or restless. Emotional symptoms can include excessive worry, fear, and difficulty concentrating."
          },
          {
            title: "Coping Strategies",
            content: "Deep breathing exercises, progressive muscle relaxation, mindfulness meditation, regular exercise, and maintaining a healthy sleep schedule can all help manage anxiety symptoms."
          }
        ]
      },
      2: {
        steps: [
          "Find a comfortable seated position with your back straight",
          "Close your eyes and take a deep breath in through your nose for 4 counts",
          "Hold your breath for 4 counts",
          "Exhale slowly through your mouth for 6 counts",
          "Repeat this cycle 5-10 times",
          "Focus on the rhythm of your breathing and let go of distracting thoughts"
        ]
      },
      3: {
        sections: [
          {
            title: "Time Management",
            content: "Create a realistic study schedule, break large tasks into smaller ones, and use time-blocking techniques to manage your academic workload effectively."
          },
          {
            title: "Study Techniques",
            content: "Use active learning methods like summarizing, teaching others, and regular review sessions. Take breaks every 45-60 minutes to maintain focus."
          },
          {
            title: "Stress Reduction",
            content: "Practice relaxation techniques, maintain social connections, and don't hesitate to seek help from academic advisors or counseling services when needed."
          }
        ]
      }
    };
    
    return contentMap[resourceId] || { sections: [{ title: "Content", content: "Detailed content would be available here." }] };
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="p-4 bg-warning-100 rounded-xl">
          <BookOpen className="h-8 w-8 text-warning-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Resources</h1>
          <p className="text-neutral-600 text-lg">Access mental health resources and self-help materials</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={handleSearch}
              className="form-input pl-12 w-full py-3 text-lg"
            />
          </div>
        </div>
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="form-select w-full sm:w-56 py-3 text-lg"
        >
          {categories.map(category => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      {filteredResources.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-neutral-300" />
          <h3 className="text-lg font-medium text-neutral-900 mb-2">No Resources Found</h3>
          <p className="text-neutral-600">
            Try adjusting your search terms or category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              onClick={() => handleResourceClick(resource)}
              className="card-hover cursor-pointer group"
            >
              <div className={`aspect-video bg-gradient-to-br from-${resource.color}-100 to-${resource.color}-200 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform`}>
                <BookOpen className={`h-12 w-12 text-${resource.color}-600`} />
              </div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                  {resource.title}
                </h3>
                <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
              </div>
              <p className="text-sm text-neutral-600 mb-4">
                {resource.description}
              </p>
              <div className="flex items-center justify-between text-sm text-neutral-500">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {resource.views > 1000 ? `${(resource.views / 1000).toFixed(1)}k` : resource.views}
                  </span>
                  <span className="flex items-center">
                    <Heart className="h-4 w-4 mr-1" />
                    {resource.likes}
                  </span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-warning-500 mr-1" />
                  {resource.rating}
                </div>
              </div>
              <div className="mt-2">
                <span className={`inline-block px-2 py-1 text-xs rounded-full bg-${resource.color}-100 text-${resource.color}-700`}>
                  {resource.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Resource Detail Modal */}
      {selectedResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-neutral-200 p-6 rounded-t-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-2">{selectedResource.title}</h2>
                  <p className="text-neutral-600 mb-4">{selectedResource.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-neutral-500">
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {selectedResource.views > 1000 ? `${(selectedResource.views / 1000).toFixed(1)}k` : selectedResource.views} views
                    </span>
                    <span className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {selectedResource.likes} likes
                    </span>
                    <span className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {selectedResource.rating} rating
                    </span>
                    <span className="px-2 py-1 text-xs rounded-full bg-primary-100 text-primary-700">
                      {selectedResource.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="text-neutral-400 hover:text-neutral-600 p-2"
                >
                  <ExternalLink className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {selectedResource.content.sections ? (
                <div className="space-y-6">
                  {selectedResource.content.sections.map((section, index) => (
                    <div key={index}>
                      <h3 className="text-xl font-semibold text-neutral-900 mb-3">{section.title}</h3>
                      <p className="text-neutral-700 leading-relaxed">{section.content}</p>
                    </div>
                  ))}
                </div>
              ) : selectedResource.content.steps ? (
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">Step-by-Step Instructions</h3>
                  <ol className="space-y-3">
                    {selectedResource.content.steps.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-neutral-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">Content</h3>
                  <p className="text-neutral-700 leading-relaxed">
                    {selectedResource.content.sections?.[0]?.content || "Detailed content would be available here."}
                  </p>
                </div>
              )}
              
              <div className="mt-8 pt-6 border-t border-neutral-200">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => {
                      alert('This would save the resource to your favorites');
                    }}
                    className="btn-outline inline-flex items-center"
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Save to Favorites
                  </button>
                  <button
                    onClick={() => setSelectedResource(null)}
                    className="btn-primary"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResourcesPage;
