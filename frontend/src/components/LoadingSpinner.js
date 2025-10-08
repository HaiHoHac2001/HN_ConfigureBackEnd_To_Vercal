import React from 'react';
import { Spinner } from '../ui-lib/index.ts';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Spinner size="xl" variant="ring" label="Loading..." />
    </div>
  );
};

export default LoadingSpinner;

