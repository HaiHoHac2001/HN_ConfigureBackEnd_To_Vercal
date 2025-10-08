// Utility functions to load lessons from JSON files
import lessonN5Data from './lessons/lesson_n5.json';

// Load lessons for a specific level from JSON files
export const loadLessonsForLevel = (level) => {
  switch (level.toUpperCase()) {
    case 'N5':
      return lessonN5Data;
    case 'N4':
      // TODO: Add N4 lesson data when available
      return [];
    case 'N3':
      // TODO: Add N3 lesson data when available
      return [];
    case 'N2':
      // TODO: Add N2 lesson data when available
      return [];
    case 'N1':
      // TODO: Add N1 lesson data when available
      return [];
    default:
      return [];
  }
};

// Get a specific lesson by level and lesson ID
export const getLessonFromJSON = (level, lessonId) => {
  const lessons = loadLessonsForLevel(level);
  return lessons.find(lesson => lesson.id === lessonId.toString()) || null;
};

// Get all available lessons for a level
export const getAvailableLessonsForLevel = (level) => {
  return loadLessonsForLevel(level);
};

// Check if a level has lessons available
export const hasLessonsForLevel = (level) => {
  const lessons = loadLessonsForLevel(level);
  return lessons.length > 0;
};
