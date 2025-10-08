// Text processing utilities for Japanese text conversion and comparison

import jaconv from 'jaconv';

/**
 * Convert text to hiragana for consistent comparison
 * @param {string} text - Input text
 * @param {string} mode - Input mode (romaji, hiragana, katakana, kanji)
 * @returns {string} - Converted text in hiragana
 */
export const convertToHiragana = (text, mode) => {
  if (!text || !text.trim()) return '';
  
  switch (mode) {
    case 'romaji':
      return jaconv.toHiragana(text.trim());
    case 'hiragana':
      return text.trim();
    case 'katakana':
      return jaconv.toHiragana(text.trim());
    case 'kanji':
      // For kanji mode, convert to hiragana
      return jaconv.toHiragana(text.trim());
    default:
      return text.trim();
  }
};

/**
 * Calculate Levenshtein distance between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Distance between strings
 */
export const levenshteinDistance = (str1, str2) => {
  const matrix = [];
  
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  return matrix[str2.length][str1.length];
};

/**
 * Check if user answer matches correct answer with fuzzy matching
 * @param {string} userAnswer - User's input
 * @param {string} correctAnswer - Correct answer
 * @param {number} threshold - Similarity threshold (0-1)
 * @returns {object} - Match result with score and isMatch
 */
export const fuzzyMatch = (userAnswer, correctAnswer, threshold = 0.8) => {
  if (!userAnswer || !correctAnswer) {
    return { isMatch: false, score: 0, distance: 0 };
  }
  
  const distance = levenshteinDistance(userAnswer, correctAnswer);
  const maxLength = Math.max(userAnswer.length, correctAnswer.length);
  const similarity = maxLength === 0 ? 1 : 1 - (distance / maxLength);
  
  return {
    isMatch: similarity >= threshold,
    score: Math.round(similarity * 100),
    distance,
    similarity
  };
};

/**
 * Normalize text for comparison (remove extra spaces, convert to lowercase)
 * @param {string} text - Input text
 * @returns {string} - Normalized text
 */
export const normalizeText = (text) => {
  if (!text) return '';
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
};

/**
 * Check exact match between user answer and correct answer
 * @param {string} userAnswer - User's input
 * @param {string} correctAnswer - Correct answer
 * @returns {boolean} - Whether answers match exactly
 */
export const exactMatch = (userAnswer, correctAnswer) => {
  if (!userAnswer || !correctAnswer) return false;
  return normalizeText(userAnswer) === normalizeText(correctAnswer);
};

/**
 * Get input mode display name
 * @param {string} mode - Input mode ID
 * @returns {string} - Display name
 */
export const getInputModeDisplayName = (mode) => {
  const modes = {
    romaji: 'Romaji',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    kanji: 'Kanji'
  };
  return modes[mode] || mode;
};

/**
 * Validate Japanese text
 * @param {string} text - Text to validate
 * @param {string} mode - Input mode
 * @returns {object} - Validation result
 */
export const validateJapaneseText = (text, mode) => {
  if (!text || !text.trim()) {
    return { isValid: false, error: 'Text is required' };
  }
  
  // Basic validation based on mode
  switch (mode) {
    case 'romaji':
      // Check if text contains only roman characters
      if (!/^[a-zA-Z\s]+$/.test(text)) {
        return { isValid: false, error: 'Romaji should contain only roman characters' };
      }
      break;
    case 'hiragana':
      // Check if text contains hiragana characters
      if (!/[\u3040-\u309F]/.test(text)) {
        return { isValid: false, error: 'Please enter hiragana characters' };
      }
      break;
    case 'katakana':
      // Check if text contains katakana characters
      if (!/[\u30A0-\u30FF]/.test(text)) {
        return { isValid: false, error: 'Please enter katakana characters' };
      }
      break;
    case 'kanji':
      // Check if text contains Japanese characters
      if (!/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/.test(text)) {
        return { isValid: false, error: 'Please enter Japanese characters' };
      }
      break;
  }
  
  return { isValid: true };
};

