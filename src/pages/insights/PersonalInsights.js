import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PersonalInsights = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 'stress_level',
      question: 'How would you rate your current stress level?',
      type: 'scale',
      options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High']
    },
    {
      id: 'coping_strategy',
      question: 'What helps you cope with difficult situations?',
      type: 'multiple',
      options: ['Talking to friends', 'Exercise', 'Meditation', 'Music', 'Taking breaks', 'Problem-solving']
    },
    {
      id: 'work_satisfaction',
      question: 'How satisfied are you with your work-life balance?',
      type: 'scale',
      options: ['Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied']
    },
    {
      id: 'support_system',
      question: 'How strong is your support system?',
      type: 'scale',
      options: ['Very Weak', 'Weak', 'Moderate', 'Strong', 'Very Strong']
    }
  ];

  const handleAnswer = (answer) => {
    setAnswers(prev => ({ ...prev, [questions[currentQuestion].id]: answer }));
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(prev => prev + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const handleMultipleSelect = (option) => {
    const currentAnswers = answers[questions[currentQuestion].id] || [];
    const newAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter(a => a !== option)
      : [...currentAnswers, option];
    
    setAnswers(prev => ({ ...prev, [questions[currentQuestion].id]: newAnswers }));
  };

  const continueToNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
        <div className="bg-white shadow-sm px-4 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <span>←</span>
              <span>Back to Home</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-3xl">🎯</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Personal Insights</h1>
            <p className="text-gray-600">Based on your responses, here's what we discovered about your strengths and growth areas</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600">💪</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Your Strengths</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="font-medium text-green-800">Resilience Building</div>
                  <div className="text-sm text-green-600">You show strong coping mechanisms</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-blue-800">Self-Awareness</div>
                  <div className="text-sm text-blue-600">Good understanding of your emotional state</div>
                </div>
              </div>
            </div>

            {/* Growth Areas */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600">🌱</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Growth Areas</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <div className="font-medium text-orange-800">Stress Management</div>
                  <div className="text-sm text-orange-600">Consider exploring relaxation techniques</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="font-medium text-purple-800">Work-Life Balance</div>
                  <div className="text-sm text-purple-600">Focus on boundary setting</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4">
                <div className="text-2xl mb-2">🧘</div>
                <div className="font-medium text-gray-900">Daily Mindfulness</div>
                <div className="text-sm text-gray-600">5-min meditation sessions</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-2xl mb-2">📚</div>
                <div className="font-medium text-gray-900">Stress Management Course</div>
                <div className="text-sm text-gray-600">Learn coping strategies</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-2xl mb-2">👥</div>
                <div className="font-medium text-gray-900">Peer Support Groups</div>
                <div className="text-sm text-gray-600">Connect with others</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
            <span>←</span>
            <span>Back</span>
          </button>
          <div className="flex space-x-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`w-8 h-2 rounded-full ${
                  index <= currentQuestion ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{currentQ.question}</h1>
          <p className="text-gray-600">Question {currentQuestion + 1} of {questions.length}</p>
        </div>

        {currentQ.type === 'scale' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {currentQ.options.map((option, index) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="p-4 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-center"
              >
                <div className="text-2xl mb-2">{index + 1}</div>
                <div className="font-medium text-gray-900 text-sm">{option}</div>
              </button>
            ))}
          </div>
        )}

        {currentQ.type === 'multiple' && (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-4xl mx-auto mb-8">
              {currentQ.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleMultipleSelect(option)}
                  className={`p-3 rounded-xl border transition-all ${
                    (answers[currentQ.id] || []).includes(option)
                      ? 'bg-blue-100 border-blue-300 text-blue-800'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="text-center">
              <button
                onClick={continueToNext}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalInsights;