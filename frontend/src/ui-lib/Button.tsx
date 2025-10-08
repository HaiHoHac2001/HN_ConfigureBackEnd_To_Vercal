import React from 'react';
import clsx from 'clsx';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'success' | 'dark' | 'outline-primary' | 'outline-secondary' | 'outline-danger' | 'outline-warning' | 'outline-success' | 'outline-dark';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  iconOnly?: boolean;
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  iconOnly = false,
  className,
  children,
  ...props
}) => {
  const baseStyle = 'rounded-full font-medium focus:outline-none transition-colors disabled:opacity-50 font-sans';
  const variantStyle = {
    primary: 'bg-sky-600 text-white hover:bg-sky-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    warning: 'bg-yellow-500 text-white hover:bg-yellow-600',
    success: 'bg-green-600 text-white hover:bg-green-700',
    dark: 'bg-gray-800 text-white hover:bg-gray-900',
    'outline-primary': 'border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white',
    'outline-secondary': 'border-2 border-gray-300 text-gray-700 hover:bg-gray-300 hover:text-gray-800',
    'outline-danger': 'border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white',
    'outline-warning': 'border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white',
    'outline-success': 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white',
    'outline-dark': 'border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white',
  };
  const sizeStyle = {
    sm: iconOnly ? 'p-1.5 text-sm' : 'px-3 py-1 text-sm',
    md: iconOnly ? 'p-2 text-base' : 'px-4 py-2 text-base',
    lg: iconOnly ? 'p-3 text-lg' : 'px-6 py-3 text-lg',
  };

  const renderContent = () => {
    if (loading) {
      if (iconOnly) {
        return (
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        );
      }
      return (
        <>
          <svg className="animate-spin mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </>
      );
    }

    if (iconOnly) {
      return <span className="flex items-center w-4 h-4">{icon}</span>;
    }

    if (!icon) {
      return children;
    }

    const iconElement = <span className={`flex items-center ${iconPosition === 'right' ? 'ml-2' : 'mr-2'} w-4 h-4`}>{icon}</span>;

    if (iconPosition === 'right') {
      return (
        <>
          {children}
          {iconElement}
        </>
      );
    }

    return (
      <>
        {iconElement}
        {children}
      </>
    );
  };

  return (
    <button
      className={clsx(
        baseStyle, 
        variantStyle[variant], 
        sizeStyle[size], 
        'flex items-center justify-center',
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {renderContent()}
    </button>
  );
};
