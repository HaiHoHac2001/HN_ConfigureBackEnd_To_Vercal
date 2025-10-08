import React from 'react';
import { Modal } from './Modal.tsx';
import { Button } from './Button.tsx';

export interface WarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  buttonText?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const WarningModal: React.FC<WarningModalProps> = ({
  isOpen,
  onClose,
  title = 'Warning',
  message,
  buttonText = 'I Understand',
  size = 'sm',
  showIcon = true
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      showCloseButton={false}
    >
       <div className="text-center">
         {showIcon && (
           <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-yellow-100 mb-4">
             <svg className="h-10 w-10 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
             </svg>
           </div>
         )}
         <p className="text-gray-600 mb-6">
           {message}
         </p>
         <div className="flex justify-center mt-6 pt-4 border-t border-gray-200">
           <Button onClick={onClose} variant="warning">
             {buttonText}
           </Button>
         </div>
       </div>
    </Modal>
  );
};
