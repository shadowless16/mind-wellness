import React from 'react';
import { useNavigate } from 'react-router-dom';

const CrisisSupport = () => {
  const navigate = useNavigate();
  const helplines = [
    {
      country: 'United States',
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      available: '24/7',
      description: 'Free and confidential emotional support'
    },
    {
      country: 'United Kingdom',
      name: 'Samaritans',
      number: '116 123',
      available: '24/7',
      description: 'Free support for anyone in emotional distress'
    },
    {
      country: 'Australia',
      name: 'Lifeline',
      number: '13 11 14',
      available: '24/7',
      description: 'Crisis support and suicide prevention'
    },
    {
      country: 'Canada',
      name: 'Talk Suicide Canada',
      number: '1-833-456-4566',
      available: '24/7',
      description: 'Bilingual crisis support service'
    }
  ];

  const immediateActions = [
    {
      title: 'Call Emergency Services',
      description: 'If you or someone else is in immediate danger',
      number: '911 / 999 / 000',
      color: 'bg-red-100 border-red-300',
      icon: '🚨'
    },
    {
      title: 'Crisis Text Line',
      description: 'Text support when you can\'t talk',
      number: 'Text HOME to 741741',
      color: 'bg-blue-100 border-blue-300',
      icon: '💬'
    },
    {
      title: 'Online Chat Support',
      description: 'Immediate online counseling',
      number: 'Available 24/7',
      color: 'bg-green-100 border-green-300',
      icon: '💻'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <span>←</span>
            <span>Back to Home</span>
          </button>
          <div className="flex items-center space-x-2 text-red-600">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">Crisis Support Available 24/7</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-3xl">🤝</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">You're Not Alone</h1>
          <p className="text-xl text-gray-600 mb-6">
            If you're experiencing a mental health crisis, immediate help is available
          </p>
          <div className="bg-red-100 border border-red-300 rounded-xl p-4 max-w-2xl mx-auto">
            <p className="text-red-800 font-medium">
              🚨 If you're in immediate danger, please call emergency services: 911 (US), 999 (UK), 000 (AU)
            </p>
          </div>
        </div>

        {/* Immediate Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Immediate Support Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {immediateActions.map((action, index) => (
              <div key={index} className={`${action.color} rounded-2xl p-6 border-2 text-center`}>
                <div className="text-4xl mb-4">{action.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-gray-700 text-sm mb-4">{action.description}</p>
                <div className="bg-white bg-opacity-80 rounded-lg p-3">
                  <div className="font-bold text-gray-900">{action.number}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Helplines by Country */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Crisis Helplines by Country</h2>
          <div className="space-y-4">
            {helplines.map((helpline, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{helpline.country}</h3>
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                        {helpline.available}
                      </span>
                    </div>
                    <div className="text-gray-900 font-medium mb-1">{helpline.name}</div>
                    <div className="text-gray-600 text-sm">{helpline.description}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 mb-2">{helpline.number}</div>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Self-Care Tips */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">While You Wait for Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-4">
              <div className="text-2xl mb-2">🫁</div>
              <h4 className="font-bold text-gray-900 mb-2">Focus on Breathing</h4>
              <p className="text-gray-600 text-sm">Take slow, deep breaths. In for 4, hold for 4, out for 4.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="text-2xl mb-2">🏠</div>
              <h4 className="font-bold text-gray-900 mb-2">Find a Safe Space</h4>
              <p className="text-gray-600 text-sm">Move to a comfortable, safe environment if possible.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="text-2xl mb-2">👥</div>
              <h4 className="font-bold text-gray-900 mb-2">Reach Out</h4>
              <p className="text-gray-600 text-sm">Contact a trusted friend, family member, or counselor.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="text-2xl mb-2">📱</div>
              <h4 className="font-bold text-gray-900 mb-2">Use Crisis Apps</h4>
              <p className="text-gray-600 text-sm">Download crisis support apps for immediate coping tools.</p>
            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-8 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Remember</h3>
          <p className="text-gray-600">
            Crisis situations are temporary. You matter, your life has value, and help is available. 
            Taking the step to seek help shows incredible strength.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CrisisSupport;