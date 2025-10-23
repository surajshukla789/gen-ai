
import React from 'react';
import { AiIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-lg p-4 border-b border-gray-700 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3">
        <AiIcon className="w-8 h-8 text-cyan-400" />
        <div>
            <h1 className="text-xl font-bold text-white tracking-wider">Gemini AI Chat</h1>
            <p className="text-sm text-gray-400">Multi-modal conversations with Gemini</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
