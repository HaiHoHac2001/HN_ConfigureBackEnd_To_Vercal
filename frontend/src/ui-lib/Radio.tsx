import React from 'react';
import clsx from 'clsx';

type RadioProps = {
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
  groupName?: string;
};

export const Radio: React.FC<RadioProps> = ({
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
  groupName,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const dotSizes = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
  };

  const variantClasses = {
    default: {
      checked: 'border-gray-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-gray-500',
      dot: 'bg-gray-600',
    },
    primary: {
      checked: 'border-primary-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-primary-500',
      dot: 'bg-primary-600',
    },
    success: {
      checked: 'border-green-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-green-500',
      dot: 'bg-green-600',
    },
    warning: {
      checked: 'border-yellow-500',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-yellow-500',
      dot: 'bg-yellow-500',
    },
    danger: {
      checked: 'border-red-600',
      unchecked: 'border-gray-300 hover:border-gray-400',
      focus: 'focus:ring-red-500',
      dot: 'bg-red-600',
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

  const radioId = `radio-${name || Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={clsx('flex flex-col', className)}>
      <div className="flex items-start">
        <div className="relative flex items-center">
          <input
            id={radioId}
            type="radio"
            name={groupName || name}
            value={value}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            className={clsx(
              'sr-only'
            )}
          />
          <label
            htmlFor={radioId}
            onClick={handleLabelClick}
            className={clsx(
              'flex items-center justify-center rounded-full border-2 transition-colors cursor-pointer',
              sizeClasses[size],
              checked
                ? variantClasses[variant].checked
                : variantClasses[variant].unchecked,
              `focus:outline-none focus:ring-2 focus:ring-offset-2 ${variantClasses[variant].focus}`,
              disabled && 'opacity-50 cursor-not-allowed',
              errorText && 'border-red-500'
            )}
          >
            {checked && (
              <div
                className={clsx(
                  'rounded-full',
                  dotSizes[size],
                  variantClasses[variant].dot
                )}
              />
            )}
          </label>
        </div>
        
        {label && (
          <label
            htmlFor={radioId}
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

// Radio Group component for managing multiple radio buttons
type RadioGroupProps = {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  errorText?: string;
  helperText?: string;
  label?: string;
};

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  value,
  onChange,
  children,
  className,
  errorText,
  helperText,
  label,
}) => {
  return (
    <div className={clsx('space-y-2', className)}>
      {label && (
        <label className={clsx(
          "block text-sm font-medium mb-2",
          errorText ? "text-red-600" : "text-gray-700"
        )}>
          {label}
        </label>
      )}
      
      <div className="space-y-2">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              groupName: name,
              checked: child.props.value === value,
              onChange: (checked: boolean) => {
                if (checked && child.props.value) {
                  onChange?.(child.props.value);
                }
              },
            });
          }
          return child;
        })}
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
