import React from 'react';
import clsx from 'clsx';

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
};

export const Card: React.FC<CardProps> = ({
    variant = 'primary',
    size = 'md',
    loading = false,
    className,
    children,
    ...props
}) => {
    const baseStyle = 'rounded-xl shadow-md p-6';
    const variantStyle = {
        primary: 'bg-white',
        secondary: 'bg-gray-100',
    };
    const sizeStyle = {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    return (
        <div
            className={clsx(baseStyle, variantStyle[variant], sizeStyle[size], className)}
            {...props}
        >
            {children}
        </div>
    );
};