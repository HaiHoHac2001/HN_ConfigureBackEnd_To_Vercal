import { salesforce } from '../utils/api';

export const lessonApi = {
  /**
   * Fetch lessons by level
   * @param {string} learnerId - The learner ID
   * @param {string} level - The level code (N1, N2, N3, N4, N5)
   * @returns {Promise<Array>} Array of lesson objects
   */
  getLessonsByLevel: async (learnerId, level) => {
    try {
      const response = await salesforce.get(`/services/apexrest/api/lessons/level/${level}/${learnerId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching lessons:', error);
      throw error;
    }
  },

  /**
   * Get a single lesson by ID
   * @param {string} learnerId - The learner ID
   * @param {string} lessonId - The lesson ID
   * @returns {Promise<Object>} Lesson object
   */
  getLessonDetail: async (learnerId, lessonId) => {
    try {
      const response = await salesforce.get(`/services/apexrest/api/lessons/detail/${lessonId}/${learnerId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching lesson detail:', error);
      throw error;
    }
  },

  /**
   * Get lesson sentences
   * @param {string} lessonId - The lesson ID
   * @returns {Promise<Array>} Array of sentence objects
   */
  getLessonSentences: async (lessonId) => {
    try {
      const response = await salesforce.get(`/services/apexrest/api/lessons/${lessonId}/sentences`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching lesson sentences:', error);
      throw error;
    }
  },

  /**
   * Get lesson progress
   * @param {string} learnerId - The learner ID
   * @param {string} lessonId - The lesson ID
   * @returns {Promise<Object>} Lesson progress object
   */
  getProgress: async (learnerId, lessonId) => {
    try {
      const response = await salesforce.post('/services/apexrest/api/progress',
        {
          learnerId,
          lessonId
        }
      );
      return response.data || [];
    } catch (error) {
      console.error('Error fetching lesson progress:', error);
      throw error;
    }
  },

  /**
   * Save attempt
   * @param {string} progressId - The progress ID
   * @param {string} sentenceId - The sentence ID
   * @param {string} userInput - The user input
   * @param {string} isCorrect - The correct answer
   * @param {string} timeTaken - The time taken
   * @returns {Promise<Object>} Attempt object
   */
  saveAttempt: async (progressId, sentenceId, userInput, isCorrect, timeTaken) => {
    try {
      console.log("Saving attempt: ", progressId, sentenceId, userInput, isCorrect, timeTaken);
      const response = await salesforce.post(`/services/apexrest/api/attempts`, {
        progressId,
        sentenceId,
        userInput,
        isCorrect,
        timeTaken
      });
      return response.data;
    } catch (error) {
      console.error('Error saving attempt:', error);
      throw error;
    }
  }
};
