import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { lessonApi } from '../api/lessonApi.js';
import { Play, ArrowLeft, BookOpen, Clock } from 'lucide-react';
import { Button, Card, Badge, Progress } from '../ui-lib/index.ts';
import { useAuth } from '../contexts/AuthContext.js';

const LessonList = () => {
  const { level } = useParams();
  const { user } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchLessons = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await lessonApi.getLessonsByLevel(user.learnerId, level);
        console.log("Lessons by level data: ", data);
        setLessons(data);
      } catch (err) {
        console.error('Error fetching lessons:', err);
        setError('Failed to load lessons. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [level, user.learnerId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
              to="/" 
              className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors mb-4 group"
            >
            <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center mr-3 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="font-medium">Back to Home</span>
          </Link>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Badge variant="primary" className="text-sm px-3 py-1">
                {level} Level
              </Badge>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              {level} Level Lessons
            </h1>
            
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose a lesson to start practicing your Japanese listening skills.
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <Card className="text-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-6"></div>
            <h3 className="text-xl font-medium text-gray-900">Loading Lessons...</h3>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Card className="text-center py-16 bg-red-50">
            <div className="text-red-500 mb-4">⚠️</div>
            <h3 className="text-xl font-medium text-red-900 mb-2">{error}</h3>
            <Button onClick={() => window.location.reload()} variant="primary" size="lg">
              Try Again
            </Button>
          </Card>
        )}

        {/* Lessons Grid */}
        {!loading && !error && lessons.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {lessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/lesson/${level}/${lesson.id}`}
                className="group block"
                onClick={() => {
                  // Save lesson data to sessionStorage for quick access
                  const lessonData = {
                    ...lesson,
                    level,
                    currentSentence: lesson.currentSentence || 1
                  };
                  console.log("Saving lesson data to sessionStorage:", lessonData);
                  sessionStorage.setItem('currentLesson', JSON.stringify(lessonData));
                }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm group-hover:scale-102 h-full">
                  <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="primary" className="text-xs">
                        Lesson {lesson.displayOrder || lesson.id}
                      </Badge>
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {Math.ceil((lesson.estimatedDuration || 0) * 2)} min
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                      {lesson.name}
                    </h3>

                    <Progress 
                      value={lesson.currentSentence - 1 || 0} 
                      max={lesson.totalSentences || 0} 
                      showLabel={true}
                      units="sentences"
                    />
                    
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                      {lesson.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center text-blue-600 font-medium text-sm">
                        <Play className="w-4 h-4 mr-1" />
                        {lesson.currentSentence === 1 ? 'Start Lesson' : lesson.status === 'Completed' ? 'Review Lesson' : 'Continue Lesson'}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (!loading && !error && 
          <Card className="text-center py-16">
            <BookOpen className="w-20 h-20 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              No Lessons Available
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              There are no lessons available for {level} level yet. 
              Check back soon for new content!
            </p>
            <Link to="/" className="flex items-center">
              <Button variant="primary" size="lg" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </Card>
        )}

        {/* Level Info */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-0">
          <div className="p-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                About {level} Level
              </h3>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </div>
            
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto text-center">
              {level === 'N5' && "N5 is the most basic level of the JLPT, focusing on basic Japanese grammar, vocabulary, and kanji. Perfect for beginners who want to start their Japanese learning journey."}
              {level === 'N4' && "N4 builds upon N5 knowledge with more complex grammar patterns and vocabulary. Suitable for learners who have completed basic Japanese studies."}
              {level === 'N3' && "N3 represents intermediate Japanese proficiency, requiring understanding of more complex sentence structures and everyday conversation topics."}
              {level === 'N2' && "N2 is upper-intermediate level, focusing on business Japanese and more sophisticated language patterns used in professional settings."}
              {level === 'N1' && "N1 is the highest level of the JLPT, requiring advanced Japanese proficiency for academic and professional communication."}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LessonList;
