
import React, { useState, useRef, useEffect } from 'react';
import { MessageAuthor, ChatMessage } from './types';
import { generateContent } from './services/geminiService';
import Header from './components/Header';
import ChatInput from './components/ChatInput';
import ChatMessageComponent from './components/ChatMessage';
import { AiIcon } from './components/icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (isLoading || (!inputText.trim() && !imageFile)) return;

    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
      author: MessageAuthor.USER,
      text: inputText,
      imageUrl: imageFile ? URL.createObjectURL(imageFile) : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    const currentImageFile = imageFile;
    setImageFile(null);

    try {
      const aiResponse = await generateContent(inputText, currentImageFile);
      const aiMessage: ChatMessage = {
        author: MessageAuthor.AI,
        text: aiResponse,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(`Failed to get response: ${errorMessage}`);
      const errorAiMessage: ChatMessage = {
          author: MessageAuthor.AI,
          text: `Sorry, I ran into an error: ${errorMessage}`
      };
      setMessages((prev) => [...prev, errorAiMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 && !isLoading && (
            <div className="text-center py-16 text-gray-400">
              <AiIcon className="w-24 h-24 mx-auto text-gray-600" />
              <h2 className="mt-4 text-3xl font-semibold">Welcome to Gemini AI Chat</h2>
              <p className="mt-2">Start a conversation by typing below. You can also attach an image.</p>
            </div>
          )}
          {messages.map((msg, index) => (
            <ChatMessageComponent key={index} message={msg} />
          ))}
          {isLoading && messages[messages.length-1].author === MessageAuthor.USER && (
            <div className="flex items-start gap-4">
                <div className="bg-gray-800 p-2 rounded-full">
                    <AiIcon className="w-8 h-8 rounded-full flex-shrink-0 text-cyan-300" />
                </div>
                <div className="max-w-xl p-4 rounded-2xl shadow-md bg-gray-700 text-gray-200 rounded-bl-none">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-75"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-150"></div>
                    </div>
                </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </main>
      <ChatInput
        inputText={inputText}
        setInputText={setInputText}
        imageFile={imageFile}
        setImageFile={setImageFile}
        onSend={handleSend}
        isLoading={isLoading}
      />
      {error && <div className="bg-red-500 text-white p-2 text-center text-sm">{error}</div>}
    </div>
  );
};

export default App;
