import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Trophy, BookOpen, TrendingUp, Play, Star, Target, Award, Zap } from 'lucide-react';
import { Card, Badge, Progress, Skeleton, Avatar } from '../ui-lib/index.ts';

const Dashboard = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper function to get user display name
  const getUserDisplayName = () => {
    if (!user) return 'User';
    
    // If user has firstName and lastName
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    
    // If user has name field, try to split it
    if (user.name) {
      const nameParts = user.name.split(' ');
      if (nameParts.length >= 2) {
        return `${nameParts[0]} ${nameParts[nameParts.length - 1]}`;
      }
      return user.name;
    }
    
    // Fallback
    return user.email || 'User';
  };


  useEffect(() => {
    // Simulate loading user progress
    setTimeout(() => {
      setProgress({
        totalLessons: 25,
        completedLessons: 8,
        averageScore: 78,
        currentStreak: 5,
        bestStreak: 12,
        levelProgress: {
          N5: { completed: 3, total: 5 },
          N4: { completed: 2, total: 5 },
          N3: { completed: 1, total: 5 },
          N2: { completed: 0, total: 5 },
          N1: { completed: 0, total: 5 }
        }
      });
      setLoading(false);
    }, 1000);
  }, []);

  const levels = [
    { id: 'N5', name: 'N5', color: 'level-n5', difficulty: 'Beginner' },
    { id: 'N4', name: 'N4', color: 'level-n4', difficulty: 'Elementary' },
    { id: 'N3', name: 'N3', color: 'level-n3', difficulty: 'Intermediate' },
    { id: 'N2', name: 'N2', color: 'level-n2', difficulty: 'Upper-Intermediate' },
    { id: 'N1', name: 'N1', color: 'level-n1', difficulty: 'Advanced' }
  ];

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center">
          <Skeleton width="80px" height="80px" variant="circular" className="mx-auto mb-4" />
          <Skeleton width="300px" height="32px" className="mx-auto mb-2" />
          <Skeleton width="400px" height="20px" className="mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <div className="flex items-center">
                <Skeleton width="32px" height="32px" variant="circular" className="mr-3" />
                <div className="flex-1">
                  <Skeleton width="120px" height="16px" className="mb-2" />
                  <Skeleton width="60px" height="24px" />
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="mb-12">
          <Skeleton width="200px" height="24px" className="mb-6" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <div className="flex items-center justify-between mb-4">
                  <Skeleton width="40px" height="24px" />
                  <Skeleton width="80px" height="16px" />
                </div>
                <Skeleton width="120px" height="20px" className="mb-2" />
                <Skeleton width="100%" height="8px" className="mb-4" />
                <Skeleton width="80px" height="16px" />
              </Card>
            ))}
          </div>
        </div>
        
        {/* Quick Actions Skeleton */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <Skeleton width="64px" height="64px" variant="circular" className="mx-auto mb-4" />
            <Skeleton width="200px" height="32px" className="mx-auto mb-2" />
            <Skeleton width="300px" height="20px" className="mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Skeleton width="48px" height="48px" variant="circular" />
                  <Skeleton width="24px" height="24px" />
                </div>
                <Skeleton width="120px" height="20px" className="mb-2" />
                <Skeleton width="200px" height="16px" className="mb-4" />
                <Skeleton width="100px" height="16px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="flex flex-col items-center mb-6">
            <Avatar
              name={getUserDisplayName()}
              size="2xl"
              className="mb-4 shadow-lg"
            />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
              Welcome back, {getUserDisplayName()}! 👋
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Continue your Japanese listening journey and track your amazing progress.
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Lessons Completed</p>
                <p className="text-3xl font-bold">
                  {progress?.completedLessons}/{progress?.totalLessons}
                </p>
                <p className="text-blue-200 text-sm mt-1">
                  {Math.round((progress?.completedLessons / progress?.totalLessons) * 100)}% Complete
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-3">
                <BookOpen className="w-8 h-8" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium mb-1">Average Score</p>
                <p className="text-3xl font-bold">{progress?.averageScore}%</p>
                <p className="text-yellow-200 text-sm mt-1">
                  {progress?.averageScore >= 80 ? 'Excellent!' : progress?.averageScore >= 60 ? 'Good job!' : 'Keep practicing!'}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-3">
                <Trophy className="w-8 h-8" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Current Streak</p>
                <p className="text-3xl font-bold">{progress?.currentStreak} days</p>
                <p className="text-green-200 text-sm mt-1">
                  {progress?.currentStreak > 0 ? 'Keep it up!' : 'Start your streak!'}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-3">
                <TrendingUp className="w-8 h-8" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Best Streak</p>
                <p className="text-3xl font-bold">{progress?.bestStreak} days</p>
                <p className="text-purple-200 text-sm mt-1">
                  {progress?.bestStreak >= 30 ? 'Amazing!' : progress?.bestStreak >= 7 ? 'Great!' : 'Keep going!'}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-3">
                <Award className="w-8 h-8" />
              </div>
            </div>
          </Card>
        </div>

        {/* Level Progress */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Learning Journey</h2>
            <p className="text-gray-600 text-lg">Master Japanese step by step through our structured levels</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {levels.map((level, index) => {
              const levelProgress = progress?.levelProgress[level.id];
              const completionRate = levelProgress 
                ? (levelProgress.completed / levelProgress.total) * 100 
                : 0;

              const getLevelColors = (levelId) => {
                switch (levelId) {
                  case 'N5': return 'from-green-400 to-green-600';
                  case 'N4': return 'from-blue-400 to-blue-600';
                  case 'N3': return 'from-yellow-400 to-orange-500';
                  case 'N2': return 'from-purple-400 to-purple-600';
                  case 'N1': return 'from-red-400 to-red-600';
                  default: return 'from-gray-400 to-gray-600';
                }
              };

              const getStatusIcon = (rate) => {
                if (rate === 100) return <Trophy className="w-5 h-5 text-yellow-500" />;
                if (rate > 0) return <Play className="w-5 h-5 text-blue-500" />;
                return <Target className="w-5 h-5 text-gray-400" />;
              };

              const getStatusText = (rate) => {
                if (rate === 100) return 'Completed';
                if (rate > 0) return 'In Progress';
                return 'Not Started';
              };

              return (
                <Link
                  key={level.id}
                  to={`/lessons/${level.id}`}
                  className="block group"
                >
                  <Card className="relative overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:scale-105">
                    {/* Background gradient */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${getLevelColors(level.id)}`} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getLevelColors(level.id)} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                            {level.name}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{level.name} Level</h3>
                            <p className="text-sm text-gray-500">{level.difficulty}</p>
                          </div>
                        </div>
                        {getStatusIcon(completionRate)}
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-medium text-gray-600">Progress</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold text-gray-900">
                              {levelProgress?.completed || 0}/{levelProgress?.total || 0}
                            </span>
                            <Badge 
                              variant={completionRate === 100 ? 'success' : completionRate > 0 ? 'primary' : 'secondary'}
                              size="sm"
                            >
                              {getStatusText(completionRate)}
                            </Badge>
                          </div>
                        </div>
                        <Progress 
                          value={completionRate} 
                          variant={completionRate === 100 ? 'success' : 'default'}
                          size="lg"
                          showLabel={true}
                          animated={completionRate > 0 && completionRate < 100}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-600 font-medium group-hover:text-blue-600 transition-colors">
                          <Play className="w-4 h-4 mr-2" />
                          {completionRate === 100 ? 'Review Lessons' : completionRate > 0 ? 'Continue Learning' : 'Start Learning'}
                        </div>
                        <div className="text-2xl group-hover:translate-x-1 transition-transform">
                          →
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mb-4">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Ready to Learn?</h3>
            <p className="text-indigo-100">Jump into your next lesson or explore new challenges</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/lesson/N5/1" className="group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">N5</span>
                  </div>
                  <Star className="w-6 h-6 text-yellow-300" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Start N5 Journey</h4>
                <p className="text-indigo-100 text-sm mb-4">Begin your Japanese learning adventure</p>
                <div className="flex items-center text-green-300 font-medium">
                  <Play className="w-4 h-4 mr-2" />
                  Start Learning
                </div>
              </div>
            </Link>

            <Link to="/lesson/N4/1" className="group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">N4</span>
                  </div>
                  <TrendingUp className="w-6 h-6 text-blue-300" />
                </div>
                <h4 className="text-lg font-semibold mb-2">Continue N4</h4>
                <p className="text-indigo-100 text-sm mb-4">Build on your foundation</p>
                <div className="flex items-center text-blue-300 font-medium">
                  <Play className="w-4 h-4 mr-2" />
                  Continue Learning
                </div>
              </div>
            </Link>

            <Link to="/lesson/N3/1" className="group">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">N3</span>
                  </div>
                  <Trophy className="w-6 h-6 text-yellow-300" />
                </div>
                <h4 className="text-lg font-semibold mb-2">N3 Challenge</h4>
                <p className="text-indigo-100 text-sm mb-4">Test your intermediate skills</p>
                <div className="flex items-center text-yellow-300 font-medium">
                  <Play className="w-4 h-4 mr-2" />
                  Take Challenge
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

