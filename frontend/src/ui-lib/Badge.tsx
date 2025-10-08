import React from 'react';
import clsx from 'clsx';
import { X } from 'lucide-react';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill' | 'square';
  dot?: boolean;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
  animated?: boolean;
  shadow?: boolean;
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  shape = 'rounded',
  dot = false,
  closable = false,
  onClose,
  className,
  animated = false,
  shadow = false,
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'secondary':
        return 'bg-gray-100 text-gray-800 border border-gray-200';
      case 'success':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'danger':
        return 'bg-red-100 text-red-800 border border-red-200';
      case 'info':
        return 'bg-cyan-100 text-cyan-800 border border-cyan-200';
      case 'gradient':
        return 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white border-0 shadow-lg';
      case 'default':
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-0.5 text-xs font-medium';
      case 'md':
        return 'px-2.5 py-1 text-sm font-medium';
      case 'lg':
        return 'px-3 py-1.5 text-base font-medium';
      default:
        return 'px-2.5 py-1 text-sm font-medium';
    }
  };

  const getShapeClasses = () => {
    switch (shape) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-none';
      case 'rounded':
      default:
        return 'rounded-md';
    }
  };

  const getAnimationClasses = () => {
    if (animated) {
      return 'animate-pulse hover:animate-none hover:scale-105 transition-all duration-200';
    }
    return 'hover:scale-105 transition-all duration-200';
  };

  const getShadowClasses = () => {
    if (shadow) {
      return 'shadow-md hover:shadow-lg';
    }
    return 'shadow-sm';
  };

  if (dot) {
    return (
      <span
        className={clsx(
          'inline-flex items-center',
          getSizeClasses(),
          getShapeClasses(),
          getVariantClasses(),
          getAnimationClasses(),
          getShadowClasses(),
          className
        )}
      >
        <span className="w-2 h-2 rounded-full bg-current mr-1" />
        {children}
        {closable && onClose && (
          <button
            onClick={onClose}
            className="ml-1 hover:bg-current hover:bg-opacity-20 rounded-full p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </span>
    );
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium',
        getSizeClasses(),
        getShapeClasses(),
        getVariantClasses(),
        getAnimationClasses(),
        getShadowClasses(),
        className
      )}
    >
      {children}
      {closable && onClose && (
        <button
          onClick={onClose}
          className="ml-1 hover:bg-current hover:bg-opacity-20 rounded-full p-0.5"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};
