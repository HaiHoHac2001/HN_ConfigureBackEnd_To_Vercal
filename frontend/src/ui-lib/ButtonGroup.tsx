import React from 'react';
import clsx from 'clsx';

type ButtonGroupProps = {
  children: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outlined' | 'filled';
  className?: string;
};

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  orientation = 'horizontal',
  size = 'md',
  variant = 'default',
  className,
}) => {
  const getOrientationClasses = () => {
    switch (orientation) {
      case 'vertical':
        return 'flex-col';
      case 'horizontal':
      default:
        return 'flex-row';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'gap-0';
      case 'md':
        return 'gap-0';
      case 'lg':
        return 'gap-0';
      default:
        return 'gap-0';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'outlined':
        return orientation === 'vertical' 
          ? 'border border-gray-300 rounded-md overflow-hidden'
          : 'border border-gray-300 rounded-lg overflow-hidden';
      case 'filled':
        return orientation === 'vertical'
          ? 'bg-gray-100 rounded-md overflow-hidden'
          : 'bg-gray-100 rounded-lg overflow-hidden';
      case 'default':
      default:
        return orientation === 'vertical'
          ? 'rounded-md overflow-hidden'
          : 'rounded-lg overflow-hidden';
    }
  };

  return (
    <div
      className={clsx(
        'inline-flex',
        getOrientationClasses(),
        getSizeClasses(),
        getVariantClasses(),
        className
      )}
      role="group"
    >
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            ...child.props,
            className: clsx(
              child.props.className,
              // Only override rounded-full for vertical orientation
              orientation === 'vertical' && '!rounded-none',
              // Remove border radius for middle buttons
              index > 0 && index < React.Children.count(children) - 1 && orientation === 'horizontal' && 'rounded-none',
              index > 0 && index < React.Children.count(children) - 1 && orientation === 'vertical' && 'rounded-none',
              // First button
              index === 0 && orientation === 'horizontal' && 'rounded-r-none',
              index === 0 && orientation === 'vertical' && 'rounded-t-md rounded-b-none',
              // Last button
              index === React.Children.count(children) - 1 && orientation === 'horizontal' && 'rounded-l-none',
              index === React.Children.count(children) - 1 && orientation === 'vertical' && 'rounded-b-md rounded-t-none',
              // Single button
              React.Children.count(children) === 1 && orientation === 'vertical' && 'rounded-sm',
              // Remove borders between buttons
              index > 0 && orientation === 'horizontal' && 'border-l-0',
              index > 0 && orientation === 'vertical' && 'border-t-0'
            ),
          });
        }
        return child;
      })}
    </div>
  );
};
