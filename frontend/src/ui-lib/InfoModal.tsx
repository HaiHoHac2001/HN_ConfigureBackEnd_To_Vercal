import React from 'react';
import { Modal } from './Modal.tsx';
import { Button } from './Button.tsx';

export interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  buttonText?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  isOpen,
  onClose,
  title = 'Information',
  message,
  buttonText = 'Got it',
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
           <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-blue-100 mb-4">
             <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
           </div>
         )}
         <p className="text-gray-600 mb-6">
           {message}
         </p>
         <div className="flex justify-center mt-6 pt-4 border-t border-gray-200">
           <Button onClick={onClose} variant="outline-primary">
             {buttonText}
           </Button>
         </div>
       </div>
    </Modal>
  );
};
