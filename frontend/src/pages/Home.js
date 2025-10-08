import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Play, User, Trophy, BookOpen, Headphones, Target, Clock, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Button, Card, Badge, Progress } from '../ui-lib/index.ts';

const Home = () => {
  const { user } = useAuth();

  const levels = [
    { id: 'N5', name: 'N5', description: 'Basic level', color: 'primary', difficulty: 'Beginner' },
    { id: 'N4', name: 'N4', description: 'Elementary level', color: 'warning', difficulty: 'Elementary' },
    { id: 'N3', name: 'N3', description: 'Intermediate level', color: 'info', difficulty: 'Intermediate' },
    { id: 'N2', name: 'N2', description: 'Upper-intermediate level', color: 'danger', difficulty: 'Upper-Intermediate' },
    { id: 'N1', name: 'N1', description: 'Advanced level', color: 'success', difficulty: 'Advanced' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
         <div className="h-screen -mt-16 pt-4 text-center relative flex flex-col justify-center items-center">
          <img src="/logo/logo4.png" alt="Japanese Logo" className="w-32 h-32 mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Master Japanese
            <span className="inline-block mx-2 px-4 py-2 bg-sky-600 text-white rounded-full text-4xl md:text-5xl font-bold">
              Listening Skills
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
            Transform your Japanese listening comprehension with our interactive, 
            AI-powered lessons designed specifically for JLPT preparation. 
            Practice with authentic audio and get instant, detailed feedback.
          </p>
          
          {!user && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/login" className="flex items-center gap-2">
                <Button variant="primary" size="lg" className="px-8 py-4 text-lg flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Get Started Free
                </Button>
              </Link>
              <span className="text-gray-500">or</span>
              <Link to="/lessons/N5" className="flex items-center gap-2">
                <Button variant="outline-primary" size="lg" className="px-8 py-4 text-lg flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Try as Guest
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* JLPT Levels */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your JLPT Level</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start your journey from beginner to advanced with our comprehensive level system
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <Link
                key={level.id}
                to={`/lessons/${level.id}`}
                className="group block"
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm group-hover:scale-102">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant={level.color} className="text-sm">
                        {level.name}
                      </Badge>
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {index === 0 ? '15-20 min' : index === 1 ? '20-25 min' : index === 2 ? '25-30 min' : index === 3 ? '30-35 min' : '35-40 min'}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 text-gray-900">{level.name} Level</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{level.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-xs text-gray-600">
                        <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                        {index === 0 ? 'Basic vocabulary & grammar' : 
                         index === 1 ? 'Elementary conversation skills' :
                         index === 2 ? 'Intermediate comprehension' :
                         index === 3 ? 'Advanced listening skills' : 'Expert-level proficiency'}
                      </div>
                      <div className="flex items-center text-xs text-gray-600">
                        <Target className="w-3 h-3 mr-2 text-blue-500" />
                        {index === 0 ? '~100 kanji' : 
                         index === 1 ? '~300 kanji' :
                         index === 2 ? '~650 kanji' :
                         index === 3 ? '~1000 kanji' : '~2000 kanji'}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-primary-600 font-medium text-sm">
                        <Play className="w-4 h-4 mr-1" />
                        Start Learning
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced features designed to accelerate your Japanese learning journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Headphones className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Interactive Audio</h3>
              <p className="text-gray-600 leading-relaxed">
                Listen to authentic Japanese audio with sentence-by-sentence playback control and variable speed options.
              </p>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Multiple Input Modes</h3>
              <p className="text-gray-600 leading-relaxed">
                Practice with Romaji, Hiragana, Katakana, or Kanji input modes to match your learning style.
              </p>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart Progress Tracking</h3>
              <p className="text-gray-600 leading-relaxed">
                Monitor your improvement with detailed analytics, streak tracking, and personalized recommendations.
              </p>
            </Card>
          </div>
        </div>

        {/* Guest Mode Info */}
        {!user && (
          <div className="mb-20">
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-0 text-center p-12">
              <div className="max-w-4xl mx-auto">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Play className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Try Before You Commit
                </h3>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                  Experience our platform with a free lesson at any level. No signup required! 
                  Create an account to save your progress and unlock advanced features.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  {levels.slice(0, 3).map((level) => (
                    <Link to={`/lessons/${level.id}`} className="flex items-center gap-2" key={level.id}>
                      <Button variant="outline-primary" size="lg" className="px-6 py-3 flex items-center gap-2">
                        <Play className="w-4 h-4" />
                        Try {level.name} Level
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Stats Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Thousands of Learners</h2>
            <p className="text-lg text-gray-600">Trusted by Japanese language students worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Active Learners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">Audio Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Available</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 p-12">
            <h2 className="text-4xl font-bold mb-4">Ready to Master Japanese?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of successful learners and start your Japanese journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/lessons/N5" className="flex items-center gap-2">
                <Button variant="secondary" size="lg" className="px-8 py-4 text-lg flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Start Learning Now
                </Button>
              </Link>
              {!user && (
                <Link to="/login" className="flex items-center gap-2">
                  <Button variant="outline-secondary" size="lg" className="px-8 py-4 text-lg flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Create Account
                  </Button>
                </Link>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;

