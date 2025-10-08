import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.js';
import AudioPlayer from '../components/AudioPlayer.js';
import InputSystem from '../components/InputSystem.js';
import LessonProgress from '../components/LessonProgress.js';
import { lessonApi } from '../api/lessonApi.js';
import { compareAnswers } from '../utils/answerComparison.js';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button, Card, Badge, Alert, Spinner } from '../ui-lib/index.ts';

const Lesson = () => {
  const { level, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [lesson, setLesson] = useState(null);
  const [currentSentence, setCurrentSentence] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [answerResults, setAnswerResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [lessonProgress, setLessonProgress] = useState(null);
  const [isReviewing, setIsReviewing] = useState(false);

  const [loading, setLoading] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [clearInput, setClearInput] = useState(false);
  const [inputMode, setInputMode] = useState('kana-only');
  const [wrongAnswerCount, setWrongAnswerCount] = useState(new Array(10).fill(0)); // Track wrong answers per sentence

  // Reset clearInput flag after it's been used
  useEffect(() => {
    if (clearInput) {
      const timer = setTimeout(() => {
        setClearInput(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [clearInput]);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        let initialSentence = 0;
        
        // First, try to get currentSentence from sessionStorage (from LessonList)
        const savedLesson = sessionStorage.getItem('currentLesson');
        if (savedLesson) {
          try {
            const lessonFromStorage = JSON.parse(savedLesson);
            if (lessonFromStorage.id === lessonId) {
              // Use currentSentence from the lesson list data
              initialSentence = Math.max(0, (lessonFromStorage.currentSentence || 1) - 1);
            }
          } catch (parseError) {
            console.log("❌ Error parsing sessionStorage lesson data", parseError);
          }
        }
        
        // Load full lesson data from API
        const lessonData = await lessonApi.getLessonDetail(user.learnerId, lessonId);
        if (lessonData) {
          setLesson(lessonData);
          
          if (lessonData.lesson.status === 'Completed') {
            setIsReviewing(true);
            initialSentence = 0;
          } else {
            // Ensure initialSentence doesn't exceed lesson length
            const maxSentence = Math.max(0, (lessonData.sentences?.length || 1) - 1);
            initialSentence = Math.min(initialSentence, maxSentence);
            
          }
          setCurrentSentence(initialSentence);
          setUserAnswers(new Array(lessonData.sentences?.length || 0).fill(''));
          setAnswerResults(new Array(lessonData.sentences?.length || 0).fill(null));
          setWrongAnswerCount(new Array(lessonData.sentences?.length || 0).fill(0));
        }
      } catch (error) {
        console.error('Error fetching lesson:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [level, lessonId]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (showResults || !lesson) return;

      switch (event.key) {
        case 'Enter':
          if (!event.shiftKey && !event.ctrlKey && !event.altKey) {
            event.preventDefault();
            // Trigger submit if there's an input
            const inputElement = document.querySelector('textarea');
            if (inputElement && inputElement.value.trim()) {
              const submitEvent = new Event('submit', { bubbles: true });
              inputElement.closest('form').dispatchEvent(submitEvent);
            }
          }
          break;
        case ' ':
          if (event.ctrlKey) {
            event.preventDefault();
            // Play/Replay audio
            const audio = document.querySelector('audio');
            if (audio) {
              if (audio.paused) {
                audio.play();
              } else {
                audio.currentTime = 0;
                audio.play();
              }
            }
          }
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showResults, lesson, currentSentence]);

  const handleSettingsChange = (settings) => {
    setInputMode(settings.inputMode);
  };

  const handleAnswerSubmit = async (answer, inputMode = 'kana-only') => {
    const newAnswers = [...userAnswers];
    newAnswers[currentSentence] = answer;
    setUserAnswers(newAnswers);
  
    // Compare answer with full sentence object
    const sentence = lesson.sentences[currentSentence];
    const comparisonResult = compareAnswers(answer, sentence, { mode: inputMode });
  
    const newResults = [...answerResults];
    newResults[currentSentence] = comparisonResult;
    setAnswerResults(newResults);

  
    if (comparisonResult.isCorrect) {
      if (lesson.lesson.status === 'In Progress') {
        // Only save attempt if lesson is in progress
        const timeTaken = wrongAnswerCount[currentSentence] + 1;
        await lessonApi.saveAttempt(lesson.progressId, sentence.id, answer, true, timeTaken);
      }

      setShowAnswer(false);
      setClearInput(true);
      // Reset wrong answer count for current sentence
      const newWrongCount = [...wrongAnswerCount];
      newWrongCount[currentSentence] = 0;
      setWrongAnswerCount(newWrongCount);
      
      
      if (currentSentence < lesson.sentences.length - 1) {
        setCurrentSentence(currentSentence + 1);
        // Reset showAnswer when moving to next sentence
        setShowAnswer(false);
      } else {
        const lessonProgress = await lessonApi.getProgress(user.learnerId, lessonId);
        console.log("Lesson progress: ", lessonProgress);
        setLessonProgress(lessonProgress);
        setShowResults(true);
        setLessonComplete(true);
      }
    } else {
      // Increment wrong answer count for current sentence
      const newWrongCount = [...wrongAnswerCount];
      newWrongCount[currentSentence] = (newWrongCount[currentSentence] || 0) + 1;
      setWrongAnswerCount(newWrongCount);
    }
  };

  const handleRestart = () => {
    setCurrentSentence(0);
    setUserAnswers(new Array(lesson.sentences.length).fill(''));
    setAnswerResults(new Array(lesson.sentences.length).fill(null));
    setShowResults(false);
    setLessonComplete(false);
    setShowAnswer(false);
    setClearInput(false);
    setWrongAnswerCount(new Array(10).fill(0));
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col items-center justify-center min-h-96">
          <Spinner size="lg" variant="ring" />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Lesson Not Found</h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">The requested lesson could not be found.</p>
          <Button
            onClick={() => navigate('/')}
            variant="primary"
            className="w-full sm:w-auto"
          >
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Header - All in one line */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate('/lessons/' + level)}
          className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center mr-3 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="font-medium">Back</span>
        </button>
        
        <div className="flex items-center space-x-2 sm:space-x-3">
          <h1 className="text-lg font-semibold text-gray-900 truncate max-w-40 sm:max-w-none">
            {lesson.lesson.name}
          </h1>
          <Badge variant="primary" className="text-sm flex-shrink-0">
            {level}
          </Badge>
          <span className="text-xs text-gray-500 flex-shrink-0">
            Lesson {lesson.lesson.displayOrder || lesson.lesson.id}
          </span>
          {!user && (
            <Badge variant="secondary" size="sm" className="flex-shrink-0">
              Guest
            </Badge>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {!showResults && (
        <div className="mb-4">
          <LessonProgress
            current={currentSentence + 1}
            total={lesson.sentences.length}
            completed={currentSentence}
          />
        </div>
      )}

      {!showResults ? (
        /* Lesson Interface */
        <Card>
          <div className="text-center mb-6">
            <AudioPlayer
              audioUrl={lesson.sentences[currentSentence].sentenceAudio.audioUrl}
              onPlaybackComplete={() => {
                // Auto-advance or show input after audio completes
              }}
            />
          </div>

          <InputSystem
            onSubmit={handleAnswerSubmit}
            onSettingsChange={handleSettingsChange}
            placeholder="Type your answer here..."
            disabled={false}
            showAnswerButton={wrongAnswerCount[currentSentence] >= 3}
            onShowAnswer={handleShowAnswer}
            clearInputOnSubmit={false}
            clearInput={clearInput}
          />

          {/* Immediate Feedback */}
          {answerResults[currentSentence] && (
            <Alert 
              variant={answerResults[currentSentence].isCorrect ? 'success' : 'error'}
              className="mt-4"
              title={answerResults[currentSentence].isCorrect ? 'Correct!' : 'Incorrect. Please try again.'}
            />
          )}

          {/* Show Answer - Small notification above input */}
          {showAnswer && (
            <Alert 
              variant="info"
              className="mt-4 mb-3"
              title="Correct Answer"
            >
              {inputMode === 'kanji' && (
                <span className="text-sm text-gray-600">{lesson.sentences[currentSentence].japaneseText}</span>
              )}
              {inputMode === 'kana-only' && (
                <span className="text-sm text-gray-600">{lesson.sentences[currentSentence].hiraganaText}</span>
              )}
              {inputMode === 'romaji' && (
                <span className="text-sm text-gray-600">{lesson.sentences[currentSentence].romajiText}</span>
              )}  
            </Alert>
          )}

          {/* Input Guide - Always show */}
          <Alert 
            variant="info"
            className="mt-4"
            title="How to Input:"
          >
            <div className="text-sm space-y-2">
              {inputMode === 'kanji' && (
                <div>
                  <strong>Kanji Mode:</strong> Must input kanji characters instead of hiragana/katakana (e.g., "来月のパーティー").
                </div>
              )}
              
              {inputMode === 'kana-only' && (
                <div>
                  <strong>Kana Mode:</strong> Type in Hiragana or Katakana only (e.g., "らいげつのぱーてぃー").
                </div>
              )}
              {inputMode === 'romaji' && (
                <div>
                  <strong>Romaji Mode:</strong> Type in romanized Japanese (e.g., "raigetsu no pa-ti-").
                </div>
              )}
            </div>
          </Alert>
          
          {/* Keyboard Shortcuts Info - Hidden on mobile */}
          <div className="mt-4 text-center hidden sm:block">
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3 inline-block">
              <div className="flex items-center space-x-4">
                <span><kbd className="px-1 py-0.5 bg-gray-200 rounded text-xs">Ctrl</kbd> + <kbd className="px-1 py-0.5 bg-gray-200 rounded text-xs">Space</kbd>: Play/Replay</span>
                <span><kbd className="px-1 py-0.5 bg-gray-200 rounded text-xs">Enter</kbd>: Check Answer</span>
              </div>
            </div>
          </div>
          
          {/* Mobile: Touch-friendly shortcuts */}
          <div className="mt-4 text-center sm:hidden">
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
              <div className="space-y-1">
                <div>Tap audio player to replay</div>
                <div>Tap "Check Answer" button to submit</div>
              </div>
            </div>
          </div>
        </Card>
      ) : (
        /* Results Screen */
        <Card>
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              Lesson Complete!
            </h2>
            
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary-600 mb-1">
                  {lessonProgress.score || 0} points
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Score</div>
              </div>
              
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-green-600 mb-1">
                  {lessonProgress.correctSentences || 0}/{lessonProgress.totalSentences || 0}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Correct</div>
              </div>
              
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
                  {lessonProgress.totalAttempts || 0}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Total Attempts</div>
              </div>
            </div>
          </div>

          {/* Answer Review */}
          {/* <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Answer Review
            </h3>
            <div className="space-y-4">
              {lesson.sentences.map((sentence, index) => {
                const userAnswer = userAnswers[index];
                const result = answerResults[index];
                const isCorrect = result ? result.isCorrect : false;
                const score = result ? result.score : 0;
                const feedback = result ? result.feedback : '';
                const reason = result ? result.reason : '';
                
                return (
                  <div key={sentence.id} className={`border rounded-lg p-3 sm:p-4 ${
                    isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-sm sm:text-base">Sentence {index + 1}</span>
                      <div className="flex items-center space-x-2">
                        {isCorrect ? (
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                        )}
                        <span className={`text-xs sm:text-sm font-medium ${
                          isCorrect ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {score || 0} points
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-gray-600">Your answer: </span>
                        <span className={`font-medium ${
                          isCorrect ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {userAnswer || '(No answer)'}
                        </span>
                      </div>
                      
                      <div>
                        <span className="text-sm text-gray-600">Correct answer: </span>
                        {inputMode === 'kanji' && (
                          <span className="text-sm text-gray-600">Kanji: </span>
                        )}
                        {inputMode === 'kana-only' && (
                          <span className="text-sm text-gray-600">Kana: </span>
                        )}
                        {inputMode === 'romaji' && (
                          <span className="text-sm text-gray-600">Romaji: </span>
                        )}
                        <span className="text-gray-900 font-medium">{sentence[inputMode + 'Text']}</span>
                      </div>
                      
                      <div>
                        <span className="text-sm text-gray-600">Translation: </span>
                        <span className="text-gray-700">{sentence.translation}</span>
                      </div>
                      
                      {feedback && (
                        <div className={`p-3 rounded-lg ${
                          isCorrect ? 'bg-green-100' : 'bg-yellow-100'
                        }`}>
                          <div className="flex items-start space-x-2">
                            <AlertCircle className={`w-4 h-4 mt-0.5 ${
                              isCorrect ? 'text-green-600' : 'text-yellow-600'
                            }`} />
                            <div>
                              <div className={`text-sm font-medium ${
                                isCorrect ? 'text-green-800' : 'text-yellow-800'
                              }`}>
                                {feedback}
                              </div>
                              {reason && (
                                <div className={`text-xs mt-1 ${
                                  isCorrect ? 'text-green-600' : 'text-yellow-600'
                                }`}>
                                  {reason}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div> */}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button
              onClick={handleRestart}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Try Again
            </Button>
            
            <Button
              onClick={() => navigate('/lessons/' + level)}
              variant="primary"
              className="w-full sm:w-auto"
            >
              {user ? 'Continue Learning' : 'Return to Home'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Lesson;
