import React from 'react';

const LessonProgress = ({ current, total, completed }) => {
  const progressPercentage = (current / total) * 100;
  const completionPercentage = (completed / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-600">
          {current}/{total} sentences
        </span>
        <span className="text-xs text-gray-400">
          {completed} done
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
          {/* Completion progress (green) */}
          <div
            className="h-full bg-green-500 transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
          
          {/* Current progress (blue) */}
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LessonProgress;

