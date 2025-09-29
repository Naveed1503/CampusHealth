import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Heart, MessageCircle, Users, BookOpen, Shield, Globe } from 'lucide-react';

function HomePage() {
  const { t } = useLanguage();

  const features = [
    {
      icon: <MessageCircle className="h-8 w-8 text-primary-600" />,
      title: 'AI Chatbot Support',
      description: 'Get instant mental health support with our intelligent chatbot that provides 24/7 assistance and guidance.',
      link: '/login'
    },
    {
      icon: <Heart className="h-8 w-8 text-danger-500" />,
      title: 'Mental Health Screening',
      description: 'Take confidential screenings to assess your mental health status with PHQ-9, GAD-7, and other validated tools.',
      link: '/login'
    },
    {
      icon: <Users className="h-8 w-8 text-success-600" />,
      title: 'Peer Support Forum',
      description: 'Connect with fellow students in a safe, moderated environment to share experiences and support each other.',
      link: '/login'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-warning-600" />,
      title: 'Resource Library',
      description: 'Access a comprehensive library of mental health resources, articles, and self-help materials in multiple languages.',
      link: '/login'
    },
    {
      icon: <Shield className="h-8 w-8 text-info-600" />,
      title: 'Confidential Appointments',
      description: 'Book private sessions with campus counselors and mental health professionals.',
      link: '/login'
    },
    {
      icon: <Globe className="h-8 w-8 text-secondary-600" />,
      title: 'Multi-Language Support',
      description: 'Access support in Hindi, Tamil, Telugu, Bengali, and other regional languages.',
      link: '/login'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container-center max-w-7xl py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
              Campus Mental Health
              <span className="block text-primary-600">Support Platform</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              A comprehensive digital mental health and psychological support system 
              designed specifically for Indian higher education institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="btn-primary text-lg px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="btn-outline text-lg px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="container-center max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 leading-tight">
              Comprehensive Mental Health Support
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need for your mental health journey, designed with Indian students in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-hover p-8 text-center group h-full flex flex-col"
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 mb-6 flex-1">
                  {feature.description}
                </p>
                <Link
                  to={feature.link}
                  className="text-primary-600 font-medium hover:text-primary-700 transition-colors inline-block"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* CTA Section */}
      <div className="py-20 bg-neutral-50">
        <div className="container-center max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
            Ready to Start Your Mental Health Journey?
          </h2>
          <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
            Join our community and take the first step towards better mental health and well-being.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/register"
              className="btn-primary text-lg px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              className="btn-outline text-lg px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="container-center max-w-7xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Campus Mental Health Platform</h3>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              Supporting student mental health across Indian higher education institutions
            </p>
            <div className="text-sm text-neutral-500">
              © 2024 Campus Mental Health Platform. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
