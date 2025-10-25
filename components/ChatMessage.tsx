
import React from 'react';
import { MessageAuthor, ChatMessage as ChatMessageType } from '../types';
import { BotIcon, UserIcon } from './Icons';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.author === MessageAuthor.BOT;

  return (
    <div className={`flex items-start gap-4 p-4 ${isBot ? '' : 'justify-end'}`}>
      {isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white">
          <BotIcon className="w-5 h-5" />
        </div>
      )}
      <div
        className={`max-w-md lg:max-w-2xl rounded-xl px-4 py-3 text-white ${
          isBot ? 'bg-gray-700 rounded-tl-none' : 'bg-blue-600 rounded-tr-none'
        }`}
      >
        <p className="text-base whitespace-pre-wrap">{message.text}</p>
      </div>
      {!isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white">
          <UserIcon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
