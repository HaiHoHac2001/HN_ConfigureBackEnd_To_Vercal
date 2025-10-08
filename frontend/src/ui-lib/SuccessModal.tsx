import React from 'react';
import { Modal } from './Modal.tsx';
import { Button } from './Button.tsx';

export interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  buttonText?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  title = 'Success!',
  message,
  buttonText = 'OK',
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
           <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-4">
             <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
             </svg>
           </div>
         )}
         <p className="text-gray-600 mb-6">
           {message}
         </p>
         <div className="flex justify-center mt-6 pt-4 border-t border-gray-200">
           <Button onClick={onClose} variant="success">
             {buttonText}
           </Button>
         </div>
       </div>
    </Modal>
  );
};
