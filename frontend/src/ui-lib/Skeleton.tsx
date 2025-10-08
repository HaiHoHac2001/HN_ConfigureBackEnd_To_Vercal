import React from 'react';
import clsx from 'clsx';

type SkeletonProps = {
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'rectangular' | 'circular';
  animation?: 'pulse' | 'wave' | 'none';
  lines?: number;
  className?: string;
};

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '1rem',
  variant = 'rectangular',
  animation = 'pulse',
  lines = 1,
  className,
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'text':
        return 'h-4';
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
      default:
        return 'rounded';
    }
  };

  const getAnimationClasses = () => {
    switch (animation) {
      case 'pulse':
        return 'animate-pulse';
      case 'wave':
        return 'animate-wave';
      case 'none':
        return '';
      default:
        return 'animate-pulse';
    }
  };

  const getWidth = () => {
    if (typeof width === 'number') {
      return `${width}px`;
    }
    return width;
  };

  const getHeight = () => {
    if (typeof height === 'number') {
      return `${height}px`;
    }
    return height;
  };

  if (lines > 1) {
    return (
      <div className={clsx('space-y-2', className)}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={clsx(
              'bg-gray-200',
              getVariantClasses(),
              getAnimationClasses()
            )}
            style={{
              width: index === lines - 1 ? '75%' : getWidth(),
              height: getHeight(),
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'bg-gray-200',
        getVariantClasses(),
        getAnimationClasses(),
        className
      )}
      style={{
        width: getWidth(),
        height: getHeight(),
      }}
    />
  );
};
