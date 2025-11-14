import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Heart, BarChart3, BookOpen, Settings as SettingsIcon, 
  Mail, Lock, HelpCircle, Phone, Download, Activity, 
  FileText, Cookie, MoreHorizontal, FileCheck, LogOut,
  ArrowLeft, Save, Camera
} from 'lucide-react';

const Settings = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'David Akinwumi',
    email: 'akdavid4real@gmail.com',
    mobile: '',
    address: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const settingsMenu = [
    { id: 'profile', label: 'Profile', icon: User, active: true },
    { id: 'insights', label: 'Personal Insights', icon: Heart },
    { id: 'wellbeing', label: 'Wellbeing Insights', icon: BarChart3 },
    { id: 'assignments', label: 'Assignments', icon: BookOpen },
    { id: 'account', label: 'Account settings', icon: SettingsIcon },
    { id: 'email', label: 'Email preferences', icon: Mail },
    { id: 'password', label: 'Change password', icon: Lock },
    { id: 'support', label: 'Contact support', icon: HelpCircle },
    { id: 'emergency', label: 'Emergency contacts', icon: Phone },
    { id: 'import', label: 'Import results', icon: Download },
    { id: 'sessions', label: 'Session Logs', icon: Activity },
    { id: 'assessment', label: 'Assessment logs', icon: FileText },
    { id: 'cookies', label: 'Manage cookies', icon: Cookie },
    { id: 'others', label: 'Others', icon: MoreHorizontal },
    { id: 'terms', label: 'Terms & conditions', icon: FileCheck }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center">
          <button onClick={() => navigate('/dashboard')} className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <SettingsIcon className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Settings</h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Settings Menu */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="p-6">
                <nav className="space-y-2">
                  {settingsMenu.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.id}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                          item.active 
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg transform scale-[1.02]' 
                            : 'text-gray-700 hover:bg-white/60 hover:shadow-md'
                        }`}
                      >
                        <IconComponent className={`w-4 h-4 ${item.active ? 'text-white' : 'text-gray-500'}`} />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
                
                {/* Logout */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 hover:shadow-md">
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Log out</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
                    <p className="text-gray-600">Manage your personal information</p>
                  </div>
                </div>

                {/* Profile Picture Section */}
                <div className="mb-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-orange-100">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white">
                        {formData.name.charAt(0)}
                      </div>
                      <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
                        <Camera className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{formData.name}</h3>
                      <p className="text-gray-600">{formData.email}</p>
                      <button className="mt-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                        Change profile picture
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Your name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Your email ID
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                    />
                  </div>

                  {/* Mobile */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Mobile number
                    </label>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                      placeholder="Enter your mobile number"
                    />
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Current address
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      rows={4}
                      maxLength={500}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none bg-white/50 backdrop-blur-sm transition-all"
                      placeholder="Enter your current address"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-500">Your address information is kept private and secure</span>
                      <span className="text-sm font-medium text-gray-600">
                        {formData.address.length}/500
                      </span>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="mt-8 flex justify-end">
                  <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2">
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements for Visual Appeal */}
      <div className="fixed top-20 right-10 w-32 h-32 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-20 blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-20 left-10 w-40 h-40 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full opacity-20 blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default Settings;