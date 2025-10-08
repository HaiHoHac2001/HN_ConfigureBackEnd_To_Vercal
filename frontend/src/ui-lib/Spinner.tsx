import React from 'react';
import clsx from 'clsx';

type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'dots' | 'pulse' | 'ring';
  color?: 'primary' | 'white' | 'gray';
  className?: string;
  label?: string;
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  variant = 'default',
  color = 'primary',
  className,
  label = 'Loading...',
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-6 h-6';
      case 'lg':
        return 'w-8 h-8';
      case 'xl':
        return 'w-12 h-12';
      default:
        return 'w-6 h-6';
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case 'white':
        return 'text-white';
      case 'gray':
        return 'text-gray-500';
      case 'primary':
      default:
        return 'text-primary-600';
    }
  };

  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={clsx(
                  'rounded-full animate-bounce',
                  getSizeClasses(),
                  getColorClasses()
                )}
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '0.6s',
                }}
              />
            ))}
          </div>
        );

      case 'pulse':
        return (
          <div
            className={clsx(
              'rounded-full animate-pulse',
              getSizeClasses(),
              getColorClasses()
            )}
          />
        );

      case 'ring':
        return (
          <div
            className={clsx(
              'border-2 border-gray-200 border-t-current rounded-full animate-spin',
              getSizeClasses(),
              getColorClasses()
            )}
          />
        );

      case 'default':
      default:
        return (
          <div
            className={clsx(
              'border-2 border-gray-200 border-t-current rounded-full animate-spin',
              getSizeClasses(),
              getColorClasses()
            )}
          />
        );
    }
  };

  return (
    <div className={clsx('flex items-center justify-center', className)}>
      {renderSpinner()}
      {label && (
        <span className={clsx('ml-2 text-sm', getColorClasses())}>
          {label}
        </span>
      )}
    </div>
  );
};