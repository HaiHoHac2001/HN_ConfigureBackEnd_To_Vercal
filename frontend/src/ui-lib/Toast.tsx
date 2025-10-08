import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

type ToastProps = {
  id?: string;
  title?: string;
  message?: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  onClose?: (id: string) => void;
  showCloseButton?: boolean;
  className?: string;
};

export const Toast: React.FC<ToastProps> = ({
  id = '',
  title,
  message,
  type = 'info',
  duration = 5000,
  position = 'top-right',
  onClose,
  showCloseButton = true,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Animate in
    const timer = setTimeout(() => setIsVisible(true), 100);
    
    // Auto close
    if (duration > 0) {
      const autoCloseTimer = setTimeout(() => {
        handleClose();
      }, duration);
      
      return () => clearTimeout(autoCloseTimer);
    }
    
    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose?.(id);
    }, 300);
  };

  const getIcon = () => {
    switch (type) {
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

  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-green-50 border-green-200',
          icon: 'text-green-400',
          title: 'text-green-800',
          message: 'text-green-700',
        };
      case 'error':
        return {
          container: 'bg-red-50 border-red-200',
          icon: 'text-red-400',
          title: 'text-red-800',
          message: 'text-red-700',
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200',
          icon: 'text-yellow-400',
          title: 'text-yellow-800',
          message: 'text-yellow-700',
        };
      case 'info':
      default:
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-400',
          title: 'text-blue-800',
          message: 'text-blue-700',
        };
    }
  };

  const getPositionStyles = () => {
    switch (position) {
      case 'top-left':
        return 'top-20 left-4';
      case 'top-center':
        return 'top-20 left-1/2 transform -translate-x-1/2';
      case 'top-right':
        return 'top-20 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default:
        return 'top-20 right-4';
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      className={clsx(
        'fixed z-50 max-w-sm w-full mx-4',
        getPositionStyles(),
        'transform transition-all duration-300 ease-in-out',
        isVisible && !isLeaving ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        className
      )}
    >
      <div
        className={clsx(
          'rounded-lg border p-4 shadow-lg',
          styles.container
        )}
      >
        <div className="flex items-start">
          <div className={clsx('flex-shrink-0', styles.icon)}>
            {getIcon()}
          </div>
          
          <div className="ml-3 flex-1">
            {title && (
              <h3 className={clsx('text-sm font-medium', styles.title)}>
                {title}
              </h3>
            )}
            {message && (
              <p className={clsx('text-sm mt-1', styles.message)}>
                {message}
              </p>
            )}
          </div>
          
          {showCloseButton && (
            <button
              onClick={handleClose}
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
    </div>
  );
};

// Toast Container for managing multiple toasts
type ToastContainerProps = {
  toasts: Array<ToastProps & { id: string }>;
  onRemove: (id: string) => void;
  position?: ToastProps['position'];
};

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onRemove,
  position = 'top-right',
}) => {
  return (
    <div className="fixed z-50">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={onRemove}
          position={position}
        />
      ))}
    </div>
  );
};

// Hook for managing toasts
export const useToast = () => {
  const [toasts, setToasts] = useState<Array<ToastProps & { id: string }>>([]);

  const addToast = (toast: Omit<ToastProps, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const success = (message: string, options?: Partial<ToastProps>) => {
    addToast({ ...options, message, type: 'success' });
  };

  const error = (message: string, options?: Partial<ToastProps>) => {
    addToast({ ...options, message, type: 'error' });
  };

  const warning = (message: string, options?: Partial<ToastProps>) => {
    addToast({ ...options, message, type: 'warning' });
  };

  const info = (message: string, options?: Partial<ToastProps>) => {
    addToast({ ...options, message, type: 'info' });
  };

  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  };
};
