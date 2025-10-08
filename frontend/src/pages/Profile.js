import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Avatar, Button, Input, Card } from '../ui-lib/index.ts';
import { Mail, Calendar, Award, Edit3, Save, X, BookOpen, Clock, Trophy } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    level: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setEditForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        level: user.level || ''
      });
    }
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
    setMessage({ type: '', text: '' });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email || '',
      level: user.level || ''
    });
    setMessage({ type: '', text: '' });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Here you would typically make an API call to update the user profile
      // For now, we'll simulate a successful update
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getUserDisplayName = () => {
    if (!user) return 'User';
    
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    
    if (user.name) {
      return user.name;
    }
    
    return user.email || 'User';
  };

  const getLevelDisplay = (level) => {
    const levelMap = {
      'n5': 'N5 (Beginner)',
      'n4': 'N4 (Elementary)',
      'n3': 'N3 (Intermediate)',
      'n2': 'N2 (Upper Intermediate)',
      'n1': 'N1 (Advanced)'
    };
    return levelMap[level] || level || 'Not specified';
  };

  const getLevelColor = (level) => {
    const colorMap = {
      'n5': 'bg-green-100 text-green-800',
      'n4': 'bg-blue-100 text-blue-800',
      'n3': 'bg-yellow-100 text-yellow-800',
      'n2': 'bg-orange-100 text-orange-800',
      'n1': 'bg-red-100 text-red-800'
    };
    return colorMap[level] || 'bg-gray-100 text-gray-800';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="xl:col-span-1">
            <Card className="p-6 text-center">
              <div className="mb-6">
                <Avatar
                  name={getUserDisplayName()}
                  size="2xl"
                  shape="circle"
                  className="mx-auto mb-4"
                />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {getUserDisplayName()}
                </h2>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(user.level)}`}>
                  <Award className="w-4 h-4 mr-1" />
                  {getLevelDisplay(user.level)}
                </div>
              </div>

              <div className="space-y-4 text-left">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span className="text-sm break-all">{user.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span className="text-sm">Member since {new Date().getFullYear()}</span>
                </div>
              </div>

              {!isEditing && (
                <Button
                  onClick={handleEdit}
                  variant="outline"
                  className="w-full mt-6"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </Card>

            {/* Stats Card */}
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="text-sm text-gray-600">Lessons Completed</span>
                  </div>
                  <span className="font-semibold text-gray-900">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm text-gray-600">Study Time</span>
                  </div>
                  <span className="font-semibold text-gray-900">24h 30m</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Trophy className="w-4 h-4 text-yellow-600 mr-2" />
                    <span className="text-sm text-gray-600">Streak</span>
                  </div>
                  <span className="font-semibold text-gray-900">7 days</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Edit Form */}
          <div className="xl:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 break-words">
                  {isEditing ? 'Edit Profile Information' : 'Profile Information'}
                </h3>
                {isEditing && (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={handleCancel}
                      variant="outline"
                      size="sm"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSave}
                      variant="primary"
                      size="sm"
                      loading={loading}
                    >
                      <Save className="w-4 h-4 mr-1" />
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  {isEditing ? (
                    <Input
                      name="firstName"
                      value={editForm.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg break-words">
                      {user.firstName || 'Not provided'}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  {isEditing ? (
                    <Input
                      name="lastName"
                      value={editForm.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg break-words">
                      {user.lastName || 'Not provided'}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  {isEditing ? (
                    <Input
                      name="email"
                      type="email"
                      value={editForm.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg break-all">
                      {user.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Japanese Level
                  </label>
                  {isEditing ? (
                    <select
                      name="level"
                      value={editForm.level}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select your level</option>
                      <option value="n5">N5 (Beginner)</option>
                      <option value="n4">N4 (Elementary)</option>
                      <option value="n3">N3 (Intermediate)</option>
                      <option value="n2">N2 (Upper Intermediate)</option>
                      <option value="n1">N1 (Advanced)</option>
                    </select>
                  ) : (
                    <p className="text-gray-900 py-2 px-3 bg-gray-50 rounded-lg break-words">
                      {getLevelDisplay(user.level)}
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Information */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Account Settings</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h5 className="font-medium text-gray-900">Email Notifications</h5>
                      <p className="text-sm text-gray-600">Receive updates about your progress</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h5 className="font-medium text-gray-900">Study Reminders</h5>
                      <p className="text-sm text-gray-600">Get reminded to practice daily</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;