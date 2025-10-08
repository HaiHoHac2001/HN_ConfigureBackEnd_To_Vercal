import React, { useState, useEffect } from 'react';
import jaconv from 'jaconv';
import { Send, RotateCcw, Trash } from 'lucide-react';
import { Button, TextArea } from '../ui-lib/index.ts';

const InputSystem = ({ 
  onSubmit, 
  placeholder = "Type your answer here...",
  disabled = false,
  showInputMode = true,
  onSettingsChange,
  onShowAnswer,
  showAnswerButton = false,
  clearInputOnSubmit = true,
  clearInput = false
}) => {
  const [input, setInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [settings, setSettings] = useState(() => {
    // Load settings from localStorage on component mount
    const savedSettings = localStorage.getItem('inputSystemSettings');
    if (savedSettings) {
      try {
        return JSON.parse(savedSettings);
      } catch (error) {
        console.error('Error parsing saved settings:', error);
      }
    }
    // Default settings if nothing saved
    return {
      inputMode: 'kana-only', // 'kanji', 'kana-only', 'romaji'
      useNumbers: false
    };
  });

  // Notify parent component about initial settings on mount
  useEffect(() => {
    if (onSettingsChange) {
      onSettingsChange(settings);
    }
  }, []); // Only run once on mount

  // Save settings to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem('inputSystemSettings', JSON.stringify(settings));
  }, [settings]);

  // Clear input when clearInput prop changes to true
  useEffect(() => {
    if (clearInput) {
      setInput('');
    }
  }, [clearInput]);

  // Auto focus on input when component mounts
  useEffect(() => {
    const textarea = document.querySelector('textarea');
    if (textarea) {
      textarea.focus();
    }
  }, []);

  // Convert input based on settings
  const convertInput = (text) => {
    if (!text.trim()) return text;

    let converted = text;

    // Only convert romaji -> hiragana if inputMode is romaji
    if (settings.inputMode === 'romaji') {
      converted = jaconv.toHiragana(converted);
    }

    // Apply number conversion if needed
    if (settings.useNumbers) {
      // TODO: Implement number conversion
    }

    return converted;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || disabled || isSubmitting) return;

    setIsSubmitting(true);
    
    // Convert input based on settings
    const convertedInput = convertInput(input);
    
    // Use the inputMode directly from settings
    const inputMode = settings.inputMode;
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Pass both input and mode to parent
    onSubmit(convertedInput, inputMode);
    
    // Only clear input if clearInputOnSubmit is true
    if (clearInputOnSubmit) {
      setInput('');
    }
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };


  return (
    <div className="space-y-4">
      {/* Input Mode Selection - Radio-style badges */}
      {showInputMode && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2 mb-4">
          <span className="text-sm font-medium text-gray-700">Input Mode:</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                const newSettings = {...settings, inputMode: 'kanji'};
                setSettings(newSettings);
                if (onSettingsChange) {
                  onSettingsChange(newSettings);
                }
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                settings.inputMode === 'kanji'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Kanji Required
            </button>
            <button
              onClick={() => {
                const newSettings = {...settings, inputMode: 'kana-only'};
                setSettings(newSettings);
                if (onSettingsChange) {
                  onSettingsChange(newSettings);
                }
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                settings.inputMode === 'kana-only'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Kana Only
            </button>
            <button
              onClick={() => {
                const newSettings = {...settings, inputMode: 'romaji'};
                setSettings(newSettings);
                if (onSettingsChange) {
                  onSettingsChange(newSettings);
                }
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                settings.inputMode === 'romaji'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Romaji
            </button>
          </div>
        </div>
      )}

      {/* Input Field */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <TextArea
            placeholder={placeholder}
            maxLength={100}
            size="sm"
            showLength
            resize="none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
            onKeyDown={handleKeyPress}
            className={`w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
            }`}
          />
        </div>

        {/* Action Buttons - Responsive layout */}
        <div className="space-y-3 !mt-0">
          {/* Mobile: 3 buttons in one row */}
          <div className="flex sm:hidden gap-2">
            <button
              type="button"
              onClick={handleReset}
              disabled={disabled || !input.trim()}
              className="flex items-center justify-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-1"
            >
              <Trash className="w-4 h-4" />
              <span>Clear</span>
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex items-center justify-center space-x-2 px-3 py-2 text-gray-500 hover:text-gray-700 transition-colors flex-1"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart</span>
            </button>

          </div>
          <div className="sm:hidden">
            {showAnswerButton && onShowAnswer && (
              <Button 
                variant="outline-secondary"
                onClick={onShowAnswer}
                disabled={disabled}
                className="flex items-center justify-center space-x-2 px-3 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-1 w-full"
              >
                <span>Show Answer</span>
              </Button>
            )}
          </div>

          {/* Mobile: Submit button in separate row */}
          <div className="sm:hidden">
            <Button
              type="submit"
              disabled={disabled || !input.trim() || isSubmitting}
              className="flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed w-full"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Answer</span>
                </>
              )}
            </Button>
          </div>

          {/* Desktop: Original layout */}
          <div className="hidden sm:flex sm:justify-between">
            <button
              type="button"
              onClick={handleReset}
              disabled={disabled || !input.trim()}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash className="w-4 h-4" />
              <span>Clear</span>
            </button>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="flex items-center space-x-2 px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart</span>
              </button>

              {showAnswerButton && onShowAnswer && (
                <Button
                  variant="outline-secondary"
                  onClick={onShowAnswer}
                  disabled={disabled}
                  className="flex items-center space-x-2 px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Show Answer</span>
                </Button>
              )}

              <Button
                type="submit"
                disabled={disabled || !input.trim() || isSubmitting}
                className="flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Answer</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>


    </div>
  );
};

export default InputSystem;

