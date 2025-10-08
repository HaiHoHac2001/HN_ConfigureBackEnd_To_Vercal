import React from 'react';
import clsx from 'clsx';
import { Check } from 'lucide-react';

type CheckboxProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  errorText?: string;
  helperText?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  indeterminate?: boolean;
  name?: string;
  value?: string;
};

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  onChange,
  label,
  disabled = false,
  errorText,
  helperText,
  className,
  size = 'md',
  variant = 'default',
  indeterminate = false,
  name,
  value,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const variantClasses = {
    default: {
      checked: 'bg-gray-600 border-gray-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-gray-500',
    },
    primary: {
      checked: 'bg-primary-600 border-primary-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-primary-500',
    },
    success: {
      checked: 'bg-green-600 border-green-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-green-500',
    },
    warning: {
      checked: 'bg-yellow-500 border-yellow-500',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-yellow-500',
    },
    danger: {
      checked: 'bg-red-600 border-red-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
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

  const checkboxId = `checkbox-${name || Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('flex flex-col', className)}>
      <div className="flex items-start">
        <div className="relative flex items-center">
          <input
            id={checkboxId}
            type="checkbox"
            name={name}
            value={value}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            className={clsx(
              'sr-only'
            )}
          />
          <label
            htmlFor={checkboxId}
            onClick={handleLabelClick}
            className={clsx(
              'flex items-center justify-center rounded border-2 transition-colors cursor-pointer',
              sizeClasses[size],
              checked || indeterminate
                ? variantClasses[variant].checked
                : variantClasses[variant].unchecked,
              `focus:outline-none focus:ring-2 focus:ring-offset-2 ${variantClasses[variant].focus}`,
              disabled && 'opacity-50 cursor-not-allowed',
              errorText && 'border-red-500'
            )}
          >
            {(checked || indeterminate) && (
              <Check
                className={clsx(
                  'text-white',
                  iconSizes[size],
                  indeterminate && !checked && 'opacity-50'
                )}
                style={{
                  transform: indeterminate && !checked ? 'rotate(0deg) scale(0.8)' : 'rotate(0deg)',
                }}
              />
            )}
          </label>
        </div>
        
        {label && (
          <label
            htmlFor={checkboxId}
            onClick={handleLabelClick}
            className={clsx(
              'ml-2 text-sm font-medium cursor-pointer',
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
