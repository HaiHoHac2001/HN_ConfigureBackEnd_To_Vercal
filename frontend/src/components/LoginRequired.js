import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { Button } from '../ui-lib/index.ts';

const LoginRequired = ({ message = "You need to login to access this page" }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Access denied
          </h2>
          <p className="text-gray-600 mb-6">
            {message}
          </p>
          
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/login')}
              variant="primary"
              className="w-full"
            >
              Login now
            </Button>
            
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRequired;
