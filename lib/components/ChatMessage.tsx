import { Message } from '@/lib/data';
import { botAvatar, botName } from '@/lib/data';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isUser && (
        <div className="flex-shrink-0 mr-2 mt-1">
          <span className="text-2xl">{botAvatar}</span>
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-md'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-md'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        {!isUser && (
          <p className="text-xs mt-1 opacity-60">{botName}</p>
        )}
      </div>
      {isUser && (
        <div className="flex-shrink-0 ml-2 mt-1">
          <span className="text-2xl">👤</span>
        </div>
      )}
    </div>
  );
}