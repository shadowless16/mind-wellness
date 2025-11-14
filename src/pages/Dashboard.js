import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Download, HelpCircle, Phone, ArrowRight, Play } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const userName = "David Akinwumi";



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900">MindShift</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">Home</button>
              <button 
                onClick={() => navigate('/library')}
                className="text-gray-600 hover:text-gray-900"
              >
                Content library
              </button>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900 text-sm flex items-center space-x-1 hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Download app</span>
            </button>
            <button className="text-gray-600 hover:text-gray-900 text-sm flex items-center space-x-1 hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
              <HelpCircle className="w-4 h-4" />
              <span>Help</span>
            </button>
            <button 
              onClick={() => navigate('/settings')}
              className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">
                {userName.charAt(0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Hey {userName}! Welcome
          </h1>
          <p className="text-xl text-gray-700">Your care options</p>
        </div>

        {/* Crisis Support */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Are you in urgent distress?</h3>
              <p className="text-gray-600">We are here for you 24/7</p>
            </div>
            <button 
              onClick={() => navigate('/crisis')}
              className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2 shadow-sm hover:shadow-md"
            >
              <Phone className="w-5 h-5 text-red-500" />
              <span>Local helpline</span>
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900">Explore more</h2>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mood Check-in Card */}
          <div className="bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-2xl p-6 relative overflow-hidden">
            <div className="relative z-10">
              <span className="bg-pink-200 text-pink-800 text-xs font-medium px-3 py-1 rounded-full">Wellbeing checkin</span>
              <h3 className="text-xl font-bold text-gray-900 mt-4 mb-6">
                1-min mood check-in: How are you feeling today?
              </h3>
              <button 
                onClick={() => navigate('/checkin')}
                className="bg-white bg-opacity-80 text-gray-900 px-6 py-3 rounded-xl font-medium hover:bg-opacity-100 transition-all flex items-center space-x-2 shadow-sm hover:shadow-md"
              >
                <Play className="w-4 h-4" />
                <span>Begin checkin</span>
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-yellow-400 rounded-full opacity-50"></div>
          </div>

          {/* Personal Insights Card */}
          <div className="bg-gradient-to-br from-blue-200 to-cyan-200 rounded-2xl p-6 relative overflow-hidden">
            <div className="relative z-10">
              <span className="bg-red-200 text-red-800 text-xs font-medium px-3 py-1 rounded-full">Personal Insights</span>
              <h3 className="text-xl font-bold text-gray-900 mt-4 mb-6">
                Find out your strengths and growth areas
              </h3>
              <button 
                onClick={() => navigate('/insights')}
                className="bg-white bg-opacity-80 text-gray-900 px-6 py-3 rounded-xl font-medium hover:bg-opacity-100 transition-all flex items-center space-x-2 shadow-sm hover:shadow-md"
              >
                <Play className="w-4 h-4" />
                <span>Begin quiz</span>
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-400 rounded-full opacity-50"></div>
          </div>
        </div>

        {/* Self-care Library Card */}
        <div className="bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl p-8 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Self-care in 5 minutes</h3>
              <p className="text-gray-800 mb-6 max-w-md">
                Explore our library of 200+ bite-sized sessions for mental health, career, relationships & more
              </p>
              <button 
                onClick={() => navigate('/library')}
                className="bg-gray-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>Open content library</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="hidden lg:block relative">
              <div className="w-32 h-32 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-full transform rotate-12"></div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-500 text-sm">🎯</span>
                </div>
                <div className="absolute bottom-2 left-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
                <div className="absolute top-8 left-8 w-4 h-4 bg-pink-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;