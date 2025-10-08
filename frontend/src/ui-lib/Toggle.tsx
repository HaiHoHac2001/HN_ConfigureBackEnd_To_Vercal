import React from 'react';
import clsx from 'clsx';

type ToggleProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  errorText?: string;
  helperText?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  name?: string;
  value?: string;
  showLabel?: boolean;
};

export const Toggle: React.FC<ToggleProps> = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  errorText,
  helperText,
  className,
  size = 'md',
  variant = 'default',
  name,
  value,
  showLabel = true,
}) => {
  const sizeClasses = {
    sm: {
      track: 'w-8 h-4',
      thumb: 'w-3 h-3',
      translate: 'translate-x-4',
    },
    md: {
      track: 'w-11 h-6',
      thumb: 'w-5 h-5',
      translate: 'translate-x-5',
    },
    lg: {
      track: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: 'translate-x-7',
    },
  };

  const variantClasses = {
    default: {
      checked: 'bg-gray-600',
      unchecked: 'bg-gray-300',
      focus: 'focus:ring-gray-500',
    },
    primary: {
      checked: 'bg-primary-600',
      unchecked: 'bg-gray-300',
      focus: 'focus:ring-primary-500',
    },
    success: {
      checked: 'bg-green-600',
      unchecked: 'bg-gray-300',
      focus: 'focus:ring-green-500',
    },
    warning: {
      checked: 'bg-yellow-500',
      unchecked: 'bg-gray-300',
      focus: 'focus:ring-yellow-500',
    },
    danger: {
      checked: 'bg-red-600',
      unchecked: 'bg-gray-300',
      focus: 'focus:ring-red-500',
    },
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange?.(e.target.checked);
    }
  };

  const handleLabelClick = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  const toggleId = `toggle-${name || Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('flex flex-col', className)}>
      <div className="flex items-center">
        <div className="relative">
          <input
            id={toggleId}
            type="checkbox"
            name={name}
            value={value}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            className="sr-only"
          />
          <label
            htmlFor={toggleId}
            onClick={handleLabelClick}
            className={clsx(
              'relative inline-flex items-center rounded-full transition-colors cursor-pointer',
              sizeClasses[size].track,
              checked
                ? variantClasses[variant].checked
                : variantClasses[variant].unchecked,
              `focus:outline-none focus:ring-2 focus:ring-offset-2 ${variantClasses[variant].focus}`,
              disabled && 'opacity-50 cursor-not-allowed',
              errorText && 'ring-2 ring-red-500'
            )}
          >
            <span
              className={clsx(
                'inline-block rounded-full bg-white shadow transform transition-transform',
                sizeClasses[size].thumb,
                checked ? sizeClasses[size].translate : 'translate-x-0.5'
              )}
            />
          </label>
        </div>
        
        {label && showLabel && (
          <label
            htmlFor={toggleId}
            onClick={handleLabelClick}
            className={clsx(
              'ml-3 text-sm font-medium cursor-pointer',
              errorText ? 'text-red-600' : 'text-gray-700',
              disabled && 'text-gray-500 cursor-not-allowed'
            )}
          >
            {label}
          </label>
        )}
      </div>
      
      {helperText && !errorText && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
      {errorText && (
        <p className="mt-1 text-sm text-red-600">{errorText}</p>
      )}
    </div>
  );
};
