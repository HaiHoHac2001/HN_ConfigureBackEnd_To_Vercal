import React from 'react';
import clsx from 'clsx';
import { Search, Eye, EyeOff } from 'lucide-react';
import { formatPhoneNumber, formatCurrency } from '../utils/validation.ts';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    variant?: 'default' | 'error' | 'search' | 'file' | 'number' | 'phone' | 'currency' | 'pin';
    className?: string;
    helperText?: string;
    errorText?: string;
    label?: string;
    icon?: React.ReactNode;
    showPassword?: boolean;
    onTogglePassword?: () => void;
    fileTypes?: string;
    onFileChange?: (files: FileList | null) => void;
    currency?: string;
    maxLength?: number;
    showLength?: boolean;
    maxWidth?: string;
};

export const Input: React.FC<InputProps> = ({
    variant = 'default',
    className,
    helperText,
    errorText,
    label,
    icon,
    showPassword,
    onTogglePassword,
    fileTypes,
    onFileChange,
    currency,
    maxLength,
    showLength,
    maxWidth,
    ...props
}) => {
    const baseStyle = 'w-full px-3 py-2 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors';
    const maxWidthStyle = maxWidth ? `max-w-${maxWidth}` : '';
    const variantStyle = {
        default: 'border-gray-300 hover:border-gray-400',
        error: 'border-red-500 hover:border-red-600',
        search: 'border-gray-300 hover:border-gray-400 pl-10',
        file: 'border-gray-300 hover:border-gray-400 cursor-pointer',
        number: 'border-gray-300 hover:border-gray-400',
        phone: 'border-gray-300 hover:border-gray-400',
        currency: 'border-gray-300 hover:border-gray-400',
        pin: 'border-gray-300 hover:border-gray-400 text-center text-lg font-mono tracking-widest',
    };

    const disabledStyle = '!bg-gray-100 !text-gray-500 !cursor-not-allowed !border-gray-300';
    const isDisabled = props.disabled;

    // File input handler
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onFileChange) {
            onFileChange(e.target.files);
        }
    };


    const renderInput = () => {
        switch (variant) {
            case 'search':
                return (
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            className={clsx(
                                baseStyle,
                                variantStyle[variant],
                                maxWidthStyle,
                                className,
                                isDisabled && disabledStyle
                            )}
                            {...props}
                        />
                    </div>
                );

            case 'file':
                return (
                    <div className="relative">
                        <input
                            type="file"
                            accept={fileTypes}
                            onChange={handleFileChange}
                            className={clsx(
                                baseStyle,
                                variantStyle[variant],
                                'file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100',
                                maxWidthStyle,
                                className,
                                isDisabled && disabledStyle
                            )}
                            {...props}
                        />
                    </div>
                );

            case 'phone':
                return (
                    <input
                        type="tel"
                        placeholder="0123 456 789"
                        maxLength={12}
                        onChange={(e) => {
                            const formatted = formatPhoneNumber(e.target.value);
                            e.target.value = formatted;
                            props.onChange?.(e);
                        }}
                        className={clsx(
                            baseStyle,
                            variantStyle[variant],
                            maxWidthStyle,
                            className,
                            isDisabled && disabledStyle
                        )}
                        {...props}
                    />
                );

            case 'currency':
                return (
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                            {currency || 'VND'}
                        </span>
                        <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            onKeyDown={(e) => {
                                // Only allow numbers, backspace, delete, tab, escape, enter
                                if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
                                    e.preventDefault();
                                }
                            }}
                            onChange={(e) => {
                                // Allow typing numbers without formatting during input
                                props.onChange?.(e);
                            }}
                            onBlur={(e) => {
                                // Format currency on blur
                                const cleaned = e.target.value.replace(/[^\d]/g, '');
                                if (cleaned) {
                                    const formatted = formatCurrency(cleaned, currency || 'VND');
                                    e.target.value = formatted;
                                }
                            }}
                            onFocus={(e) => {
                                // Show raw number when focused for easy editing
                                const cleaned = e.target.value.replace(/[^\d]/g, '');
                                if (cleaned) {
                                    e.target.value = cleaned;
                                }
                            }}
                            className={clsx(
                                baseStyle,
                                variantStyle[variant],
                                'pl-12',
                                maxWidthStyle,
                                className,
                                isDisabled && disabledStyle
                            )}
                            {...props}
                        />
                    </div>
                );

            case 'pin':
                return (
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={maxLength || 6}
                        onKeyDown={(e) => {
                            // Only allow numbers, backspace, delete, tab, escape, enter
                            if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
                                e.preventDefault();
                            }
                        }}
                        className={clsx(
                            baseStyle,
                            variantStyle[variant],
                            maxWidthStyle,
                            className,
                            isDisabled && disabledStyle
                        )}
                        {...props}
                    />
                );

            case 'number':
                return (
                    <div className="flex items-center">
                        <button
                            type="button"
                            className="px-3 py-2 border border-gray-300 rounded-l-xl bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                                const input = document.querySelector(`input[name="${props.name}"]`) as HTMLInputElement;
                                if (input) {
                                    const currentValue = parseInt(input.value) || 0;
                                    input.value = (currentValue - 1).toString();
                                    props.onChange?.({
                                        target: input,
                                        currentTarget: input,
                                    } as React.ChangeEvent<HTMLInputElement>);
                                }
                            }}
                            disabled={isDisabled}
                        >
                            -
                        </button>
                        <input
                            type="number"
                            className={clsx(
                                baseStyle,
                                variantStyle[variant],
                                'rounded-none border-l-0 border-r-0',
                                '[-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
                                maxWidthStyle,
                                className,
                                isDisabled && disabledStyle
                            )}
                            {...props}
                        />
                        <button
                            type="button"
                            className="px-3 py-2 border border-gray-300 rounded-r-xl bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                                const input = document.querySelector(`input[name="${props.name}"]`) as HTMLInputElement;
                                if (input) {
                                    const currentValue = parseInt(input.value) || 0;
                                    input.value = (currentValue + 1).toString();
                                    props.onChange?.({
                                        target: input,
                                        currentTarget: input,
                                    } as React.ChangeEvent<HTMLInputElement>);
                                }
                            }}
                            disabled={isDisabled}
                        >
                            +
                        </button>
                    </div>
                );

            default:
                return (
                    <div className="relative">
                        {icon && (
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                {icon}
                            </div>
                        )}
                        <input
                            type={showPassword ? 'text' : props.type || 'text'}
                            className={clsx(
                                baseStyle,
                                variantStyle[variant],
                                icon && 'pl-10',
                                maxWidthStyle,
                                isDisabled && disabledStyle,
                                className
                            )}
                            {...props}
                        />
                        {props.type === 'password' && onTogglePassword && (
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                onClick={onTogglePassword}
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        )}
                    </div>
                );
        }
    };

    return (
        <div className="w-full">
            {label && (
                <label className={clsx(
                    "block text-sm font-medium mb-1",
                    errorText ? "text-red-600" : "text-gray-700"
                )}>
                    {label}
                </label>
            )}
            {renderInput()}
            {helperText && !errorText && (
                <p className="mt-1 text-sm text-gray-500">{helperText}</p>
            )}
            {errorText && (
                <p className="mt-1 text-sm text-red-600">{errorText}</p>
            )}
            {showLength && maxLength && (
                <p className="mt-1 text-sm text-gray-500 text-right">
                    {props.value?.toString().length || 0}/{maxLength}
                </p>
            )}
        </div>
    );
};