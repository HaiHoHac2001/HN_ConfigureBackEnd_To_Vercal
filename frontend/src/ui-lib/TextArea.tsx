import React, { useState } from 'react';
import clsx from 'clsx';

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  helperText?: string;
  errorText?: string;
  showLength?: boolean;
  maxLength?: number;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  minWidth?: string;
  maxWidth?: string;
  minHeight?: string;
  maxHeight?: string;
  className?: string;
};

export const TextArea: React.FC<TextAreaProps> = ({
  variant = 'default',
  size = 'md',
  label,
  helperText,
  errorText,
  showLength,
  maxLength,
  resize = 'vertical',
  minWidth,
  maxWidth,
  minHeight,
  maxHeight,
  className,
  onChange,
  ...props
}) => {
  const [currentLength, setCurrentLength] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentLength(e.target.value.length);
    onChange?.(e);
  };

  // Build custom styles for size constraints
  const customStyles = {
    ...(minWidth && { minWidth }),
    ...(maxWidth && { maxWidth }),
    ...(minHeight && { minHeight }),
    ...(maxHeight && { maxHeight }),
  };

  const baseStyle = 'w-full px-3 py-2 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors';
  
  const variantStyle = {
    default: 'border-gray-300 hover:border-gray-400',
    error: 'border-red-500 hover:border-red-600',
    success: 'border-green-500 hover:border-green-600',
  };

  const sizeStyle = {
    sm: 'h-20 text-sm',
    md: 'h-32 text-sm',
    lg: 'h-48 text-base',
    xl: 'h-64 text-base',
  };

  const resizeStyle = {
    none: 'resize-none',
    vertical: 'resize-y',
    horizontal: 'resize-x',
    both: 'resize',
  };

  const disabledStyle = '!bg-gray-100 !text-gray-500 !cursor-not-allowed !border-gray-300';
  const isDisabled = props.disabled;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <textarea
        className={clsx(
          baseStyle,
          variantStyle[variant],
          sizeStyle[size],
          resizeStyle[resize],
          className,
          isDisabled && disabledStyle
        )}
        style={customStyles}
        maxLength={maxLength}
        onChange={handleChange}
        {...props}
      />
      
      <div className="flex justify-between items-center mt-1">
        {errorText ? (
          <p className="text-xs text-red-500">{errorText}</p>
        ) : helperText ? (
          <p className="text-xs text-gray-500">{helperText}</p>
        ) : (
          <div />
        )}
        
        {showLength && maxLength && (
          <p className="text-xs text-gray-400">
            {currentLength}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
};
