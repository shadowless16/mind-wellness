import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MoodCheckin = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedEmotions, setSelectedEmotions] = useState([]);

  const moods = [
    { id: 'great', emoji: '😄', label: 'Great', color: 'bg-green-100 border-green-300' },
    { id: 'good', emoji: '🙂', label: 'Good', color: 'bg-blue-100 border-blue-300' },
    { id: 'okay', emoji: '😐', label: 'Okay', color: 'bg-yellow-100 border-yellow-300' },
    { id: 'low', emoji: '😔', label: 'Low', color: 'bg-orange-100 border-orange-300' },
    { id: 'awful', emoji: '😰', label: 'Awful', color: 'bg-red-100 border-red-300' }
  ];

  const emotions = [
    { id: 'anxious', emoji: '😰', label: 'Anxious', color: 'hover:bg-red-50 hover:border-red-200' },
    { id: 'stressed', emoji: '😤', label: 'Stressed', color: 'hover:bg-orange-50 hover:border-orange-200' },
    { id: 'overwhelmed', emoji: '😵', label: 'Overwhelmed', color: 'hover:bg-red-50 hover:border-red-200' },
    { id: 'tired', emoji: '😴', label: 'Tired', color: 'hover:bg-gray-50 hover:border-gray-200' },
    { id: 'frustrated', emoji: '😠', label: 'Frustrated', color: 'hover:bg-red-50 hover:border-red-200' },
    { id: 'calm', emoji: '😌', label: 'Calm', color: 'hover:bg-blue-50 hover:border-blue-200' },
    { id: 'focused', emoji: '🎯', label: 'Focused', color: 'hover:bg-green-50 hover:border-green-200' },
    { id: 'energetic', emoji: '⚡', label: 'Energetic', color: 'hover:bg-yellow-50 hover:border-yellow-200' },
    { id: 'grateful', emoji: '🙏', label: 'Grateful', color: 'hover:bg-purple-50 hover:border-purple-200' },
    { id: 'hopeful', emoji: '🌟', label: 'Hopeful', color: 'hover:bg-indigo-50 hover:border-indigo-200' }
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setTimeout(() => setCurrentStep(2), 500);
  };

  const toggleEmotion = (emotion) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion.id) 
        ? prev.filter(e => e !== emotion.id)
        : [...prev, emotion.id]
    );
  };

  const handleComplete = () => {
    setCurrentStep(3);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <span>←</span>
            <span>Back</span>
          </button>
          <div className="flex space-x-2">
            <div className={`w-8 h-2 rounded-full ${currentStep >= 1 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-2 rounded-full ${currentStep >= 2 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-2 rounded-full ${currentStep >= 3 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {currentStep === 1 && (
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">How are you feeling today?</h1>
            <p className="text-gray-600 mb-8">Select the option that best describes your current mood</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => handleMoodSelect(mood)}
                  className={`p-6 rounded-2xl border-2 transition-all hover:scale-105 ${
                    selectedMood?.id === mood.id ? mood.color : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <div className="font-medium text-gray-900">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">What emotions are you experiencing?</h1>
            <p className="text-gray-600 mb-8">Select all that apply (optional)</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto mb-8">
              {emotions.map((emotion) => (
                <button
                  key={emotion.id}
                  onClick={() => toggleEmotion(emotion)}
                  className={`p-4 rounded-2xl border-2 transition-all transform hover:scale-105 ${
                    selectedEmotions.includes(emotion.id)
                      ? 'bg-indigo-100 border-indigo-300 text-indigo-800 shadow-lg scale-105'
                      : `bg-white border-gray-200 ${emotion.color} shadow-sm`
                  }`}
                >
                  <div className="text-2xl mb-2">{emotion.emoji}</div>
                  <div className="font-medium text-sm">{emotion.label}</div>
                </button>
              ))}
            </div>

            <div className="flex flex-col items-center space-y-4">
              {selectedEmotions.length > 0 && (
                <div className="text-sm text-gray-600">
                  {selectedEmotions.length} emotion{selectedEmotions.length !== 1 ? 's' : ''} selected
                </div>
              )}
              <button
                onClick={handleComplete}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
              >
                Complete Check-in
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Check-in Complete!</h1>
            <p className="text-gray-600 mb-8">Thank you for sharing. Here are some suggestions based on your mood:</p>
            
            <div className="bg-white rounded-2xl p-6 max-w-md mx-auto">
              <h3 className="font-semibold text-gray-900 mb-4">Recommended for you</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg text-left">
                  <div className="font-medium text-gray-900">5-min breathing exercise</div>
                  <div className="text-sm text-gray-600">Quick relaxation technique</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg text-left">
                  <div className="font-medium text-gray-900">Mood tracking insights</div>
                  <div className="text-sm text-gray-600">See your progress over time</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodCheckin;