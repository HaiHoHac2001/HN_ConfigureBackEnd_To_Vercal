import React from 'react';
import clsx from 'clsx';
import { X, AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react';

type BannerProps = {
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ReactNode;
  className?: string;
};

export const Banner: React.FC<BannerProps> = ({
  children,
  variant = 'info',
  dismissible = false,
  onDismiss,
  icon,
  className,
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return {
          container: 'bg-green-50 border-green-200',
          icon: 'text-green-400',
          text: 'text-green-800',
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200',
          icon: 'text-yellow-400',
          text: 'text-yellow-800',
        };
      case 'error':
        return {
          container: 'bg-red-50 border-red-200',
          icon: 'text-red-400',
          text: 'text-red-800',
        };
      case 'info':
      default:
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-400',
          text: 'text-blue-800',
        };
    }
  };

  const getDefaultIcon = () => {
    switch (variant) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      case 'info':
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const styles = getVariantClasses();

  return (
    <div
      className={clsx(
        'rounded-lg border p-4',
        styles.container,
        className
      )}
    >
      <div className="flex items-start">
        <div className={clsx('flex-shrink-0', styles.icon)}>
          {icon || getDefaultIcon()}
        </div>
        
        <div className={clsx('ml-3 flex-1', styles.text)}>
          {children}
        </div>
        
        {dismissible && onDismiss && (
          <button
            onClick={onDismiss}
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
