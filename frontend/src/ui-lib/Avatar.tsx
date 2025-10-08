import React from 'react';
import clsx from 'clsx';
import { User } from 'lucide-react';

type AvatarProps = {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'away' | 'busy';
  statusColor?: 'green' | 'red' | 'yellow' | 'gray';
  className?: string;
  onClick?: () => void;
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  statusColor = 'green',
  className,
  onClick,
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'xs':
        return 'w-6 h-6 text-xs';
      case 'sm':
        return 'w-8 h-8 text-sm';
      case 'md':
        return 'w-10 h-10 text-base';
      case 'lg':
        return 'w-12 h-12 text-lg';
      case 'xl':
        return 'w-16 h-16 text-xl';
      case '2xl':
        return 'w-20 h-20 text-2xl';
      default:
        return 'w-10 h-10 text-base';
    }
  };

  const getStatusColor = () => {
    switch (statusColor) {
      case 'green':
        return 'bg-green-500';
      case 'red':
        return 'bg-red-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'gray':
        return 'bg-gray-500';
      default:
        return 'bg-green-500';
    }
  };

  const getStatusSize = () => {
    switch (size) {
      case 'xs':
        return 'w-2 h-2';
      case 'sm':
        return 'w-2.5 h-2.5';
      case 'md':
        return 'w-3 h-3';
      case 'lg':
        return 'w-3.5 h-3.5';
      case 'xl':
        return 'w-4 h-4';
      case '2xl':
        return 'w-5 h-5';
      default:
        return 'w-3 h-3';
    }
  };

  return (
    <div className={clsx(
      'relative inline-block',
      shape === 'circle' ? 'rounded-full' : 'rounded-lg',
      className)}>
      <div
        className={clsx(
          'relative flex items-center justify-center bg-gray-200 text-gray-600 font-medium',
          getSizeClasses(),
          shape === 'circle' ? 'rounded-full' : 'rounded-lg',
          onClick && 'cursor-pointer hover:opacity-80 transition-opacity'
        )}
        onClick={onClick}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className={clsx(
              'object-cover',
              getSizeClasses(),
              shape === 'circle' ? 'rounded-full' : 'rounded-lg'
            )}
          />
        ) : name ? (
          <span className="font-medium">{getInitials(name)}</span>
        ) : (
          <User className="w-1/2 h-1/2" />
        )}
      </div>
      
      {status && (
        <div
          className={clsx(
            'absolute bottom-0 right-0 rounded-full border-2 border-white',
            getStatusSize(),
            getStatusColor()
          )}
        />
      )}
    </div>
  );
};
