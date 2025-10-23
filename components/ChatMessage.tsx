
import React from 'react';
import { ChatMessage, MessageAuthor } from '../types';
import { UserIcon, AiIcon } from './icons';

interface ChatMessageProps {
  message: ChatMessage;
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.author === MessageAuthor.USER;

  const wrapperClasses = `flex items-start gap-4 ${isUser ? 'justify-end' : ''}`;
  const messageClasses = `max-w-xl p-4 rounded-2xl shadow-md ${
    isUser
      ? 'bg-blue-600 text-white rounded-br-none'
      : 'bg-gray-700 text-gray-200 rounded-bl-none'
  }`;
  
  const Avatar = isUser ? UserIcon : AiIcon;
  const avatarClasses = `w-8 h-8 rounded-full flex-shrink-0 ${isUser ? 'text-blue-300' : 'text-cyan-300'}`;

  return (
    <div className={wrapperClasses}>
      {!isUser && (
         <div className="bg-gray-800 p-2 rounded-full">
            <Avatar className={avatarClasses} />
         </div>
      )}
      <div className={messageClasses}>
        {message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="User upload"
            className="rounded-lg mb-2 max-w-xs max-h-64 object-cover"
          />
        )}
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
      {isUser && (
        <div className="bg-gray-800 p-2 rounded-full">
            <Avatar className={avatarClasses} />
        </div>
      )}
    </div>
  );
};

export default ChatMessageComponent;
