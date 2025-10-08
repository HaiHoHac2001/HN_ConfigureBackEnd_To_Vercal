import React from 'react';
import clsx from 'clsx';
import { AlertCircle, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

type AlertProps = {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children?: React.ReactNode;
  onClose?: () => void;
  showIcon?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  dismissible?: boolean;
};

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  onClose,
  showIcon = true,
  className,
  size = 'md',
  dismissible = false,
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          container: 'bg-green-50 border-green-200 text-green-800',
          icon: 'text-green-400',
          title: 'text-green-800',
          content: 'text-green-700',
        };
      case 'error':
        return {
          container: 'bg-red-50 border-red-200 text-red-800',
          icon: 'text-red-400',
          title: 'text-red-800',
          content: 'text-red-700',
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
          icon: 'text-yellow-400',
          title: 'text-yellow-800',
          content: 'text-yellow-700',
        };
      case 'info':
      default:
        return {
          container: 'bg-blue-50 border-blue-200 text-blue-800',
          icon: 'text-blue-400',
          title: 'text-blue-800',
          content: 'text-blue-700',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 text-sm';
      case 'md':
        return 'px-4 py-3 text-base';
      case 'lg':
        return 'px-6 py-4 text-lg';
      default:
        return 'px-4 py-3 text-base';
    }
  };

  const styles = getVariantStyles();

  return (
    <div
      className={clsx(
        'rounded-lg border',
        styles.container,
        getSizeStyles(),
        className
      )}
      role="alert"
    >
      <div className="flex items-start">
        {showIcon && (
          <div className={clsx('flex-shrink-0', styles.icon)}>
            {getIcon()}
          </div>
        )}
        
        <div className={clsx('flex-1', showIcon && 'ml-3')}>
          {title && (
            <h3 className={clsx('font-medium', styles.title)}>
              {title}
            </h3>
          )}
          
          {children && (
            <div className={clsx('mt-1', styles.content)}>
              {children}
            </div>
          )}
        </div>
        
        {dismissible && onClose && (
          <button
            onClick={onClose}
            className={clsx(
              'ml-4 flex-shrink-0 rounded-md p-1.5 transition-colors',
              'hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500',
              styles.icon
            )}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
