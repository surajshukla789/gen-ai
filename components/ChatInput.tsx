
import React, { useRef, ChangeEvent } from 'react';
import Spinner from './Spinner';
import { PaperClipIcon, SendIcon } from './icons';

interface ChatInputProps {
  inputText: string;
  setInputText: (text: string) => void;
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  onSend: () => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  inputText,
  setInputText,
  imageFile,
  setImageFile,
  onSend,
  isLoading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleSendClick = () => {
    if (isLoading || (!inputText.trim() && !imageFile)) return;
    onSend();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendClick();
    }
  };
  
  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    setInputText(target.value);
    target.style.height = 'auto';
    target.style.height = `${target.scrollHeight}px`;
  };

  return (
    <div className="bg-gray-800 p-4 border-t border-gray-700">
        <div className="max-w-4xl mx-auto">
            {imageFile && (
                <div className="mb-2 bg-gray-700/50 p-2 rounded-lg inline-flex items-center gap-2 text-sm">
                    <img src={URL.createObjectURL(imageFile)} alt="Preview" className="w-12 h-12 rounded object-cover" />
                    <span className="text-gray-300">{imageFile.name}</span>
                    <button onClick={() => setImageFile(null)} className="text-red-400 hover:text-red-300 text-xl font-bold">&times;</button>
                </div>
            )}
            <div className="relative flex items-end bg-gray-900 rounded-xl p-2">
                <button 
                    onClick={handleAttachClick}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    aria-label="Attach file"
                >
                    <PaperClipIcon className="w-6 h-6" />
                </button>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*"
                />
                <textarea
                    ref={textAreaRef}
                    value={inputText}
                    onInput={handleInput}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask Gemini anything..."
                    className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none max-h-48 px-2"
                    rows={1}
                    disabled={isLoading}
                />
                <button
                    onClick={handleSendClick}
                    disabled={isLoading || (!inputText.trim() && !imageFile)}
                    className="p-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors"
                    aria-label="Send message"
                >
                    {isLoading ? <Spinner /> : <SendIcon className="w-6 h-6" />}
                </button>
            </div>
        </div>
    </div>
  );
};

export default ChatInput;
