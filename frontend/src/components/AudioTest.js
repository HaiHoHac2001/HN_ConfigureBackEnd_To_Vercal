import React, { useState } from 'react';
import AudioPlayer from './AudioPlayer';

const AudioTest = () => {
  const [testUrl, setTestUrl] = useState('/audio/n4/a02gL000008OKdCQAW/sentence1.mp3');
  
  const testUrls = [
    '/audio/n4/a02gL000008OKdCQAW/sentence1.mp3',
    '/audio/n4/a02gL000008OKdCQAW/sentence2.mp3',
    '/audio/n4/a02gL000008OKdCQAW/sentence3.mp3'
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Audio Test Component</h1>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Test Audio URL:
        </label>
        <select
          value={testUrl}
          onChange={(e) => setTestUrl(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg"
        >
          {testUrls.map((url, index) => (
            <option key={index} value={url}>
              {url}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Audio Player Test</h2>
        <AudioPlayer 
          audioUrl={testUrl}
          onPlaybackComplete={() => console.log('Audio playback completed')}
        />
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Debug Information:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Current URL: {testUrl}</li>
          <li>• Expected file path: public{testUrl}</li>
          <li>• Check browser console for audio loading logs</li>
          <li>• Check Network tab in DevTools for 404 errors</li>
        </ul>
      </div>
    </div>
  );
};

export default AudioTest;
