import React from 'react';
import clsx from 'clsx';

type ProgressProps = {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  striped?: boolean;
  className?: string;
  units?: string;
};

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  label,
  units,
  animated = false,
  striped = false,
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-2';
      case 'md':
        return 'h-4';
      case 'lg':
        return 'h-6';
      default:
        return 'h-4';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'danger':
        return 'bg-red-500';
      case 'info':
        return 'bg-blue-500';
      case 'default':
      default:
        return 'bg-sky-500';
    }
  };

  const getStripedClasses = () => {
    if (striped) {
      return 'bg-stripes';
    }
    return '';
  };

  const getAnimatedClasses = () => {
    if (animated) {
      return 'animate-pulse';
    }
    return '';
  };

  return (
    <div className={clsx('w-full', className)}>
      {/* Label */}
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            {label || `${Math.round(percentage)}%`}
          </span>
          {showLabel && (
            <span className="text-sm text-gray-500">
              {value}/{max} {units || ''}
            </span>
          )}
        </div>
      )}

      {/* Progress bar */}
      <div
        className={clsx(
          'w-full bg-gray-200 rounded-full overflow-hidden',
          getSizeClasses()
        )}
      >
        <div
          className={clsx(
            'h-full transition-all duration-300 ease-in-out',
            getVariantClasses(),
            getStripedClasses(),
            getAnimatedClasses()
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
