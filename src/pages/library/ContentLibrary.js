import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ContentLibrary = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContent, setSelectedContent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const categories = [
    { id: 'all', label: 'All', count: 200 },
    { id: 'stress', label: 'Stress & Anxiety', count: 45 },
    { id: 'sleep', label: 'Sleep', count: 32 },
    { id: 'relationships', label: 'Relationships', count: 28 },
    { id: 'career', label: 'Career', count: 35 },
    { id: 'mindfulness', label: 'Mindfulness', count: 40 },
    { id: 'resilience', label: 'Resilience', count: 20 }
  ];

  const content = [
    {
      id: 1,
      title: 'Quick Stress Relief',
      description: 'A 5-minute breathing exercise to calm your mind',
      duration: '5 min',
      type: 'Audio',
      category: 'stress',
      color: 'bg-red-100 border-red-200',
      icon: '🫁'
    },
    {
      id: 2,
      title: 'Better Sleep Tonight',
      description: 'Progressive muscle relaxation for deeper sleep',
      duration: '15 min',
      type: 'Audio',
      category: 'sleep',
      color: 'bg-purple-100 border-purple-200',
      icon: '🌙'
    },
    {
      id: 3,
      title: 'Mindful Morning',
      description: 'Start your day with intention and clarity',
      duration: '10 min',
      type: 'Guided',
      category: 'mindfulness',
      color: 'bg-green-100 border-green-200',
      icon: '🌅'
    },
    {
      id: 4,
      title: 'Difficult Conversations',
      description: 'Navigate challenging workplace discussions',
      duration: '12 min',
      type: 'Article',
      category: 'relationships',
      color: 'bg-blue-100 border-blue-200',
      icon: '💬'
    },
    {
      id: 5,
      title: 'Building Confidence',
      description: 'Overcome imposter syndrome and self-doubt',
      duration: '8 min',
      type: 'Video',
      category: 'career',
      color: 'bg-yellow-100 border-yellow-200',
      icon: '💪'
    },
    {
      id: 6,
      title: 'Emotional Resilience',
      description: 'Bounce back stronger from setbacks',
      duration: '20 min',
      type: 'Course',
      category: 'resilience',
      color: 'bg-indigo-100 border-indigo-200',
      icon: '🌱'
    }
  ];

  const filteredContent = content.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContentClick = (item) => {
    setSelectedContent(item);
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <span>←</span>
            <span>Back to Home</span>
          </button>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Content Library</h1>
          <p className="text-xl text-gray-600 mb-6">
            200+ bite-sized sessions for mental health, career, relationships & more
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full border transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
              }`}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>

        {/* Featured Content */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Featured This Week</h2>
              <p className="text-blue-100 mb-4">Master stress management with our expert-led series</p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors">
                Start Series
              </button>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-4xl">🎯</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map((item) => (
            <div
              key={item.id}
              className={`${item.color} rounded-2xl p-6 border-2 cursor-pointer hover:shadow-lg transition-all hover:scale-105`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{item.icon}</div>
                <div className="text-right">
                  <span className="bg-white bg-opacity-80 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                    {item.type}
                  </span>
                  <div className="text-xs text-gray-600 mt-1">{item.duration}</div>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700 text-sm mb-4">{item.description}</p>
              
              <button 
                onClick={() => handleContentClick(item)}
                className="w-full bg-white bg-opacity-80 text-gray-900 py-2 rounded-lg font-medium hover:bg-opacity-100 transition-all"
              >
                {selectedContent?.id === item.id && isPlaying ? 'Playing...' : 'Start Session'}
              </button>
            </div>
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No content found</h3>
            <p className="text-gray-600">Try adjusting your search or category filter</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="bg-white rounded-2xl p-8 mt-8 text-center shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need something specific?</h3>
          <p className="text-gray-600 mb-6">Can't find what you're looking for? Our coaches can create personalized content for you.</p>
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all">
            Book a Coach Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentLibrary;