import { CheckCheck } from 'lucide-react';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
}

export default function MessageBubble({ message, isMe }: MessageBubbleProps) {
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-2`}>
      <div
        className={`max-w-[75%] px-4 py-2.5 ${
          isMe
            ? 'gradient-green-blue rounded-2xl rounded-br-md shadow-neon-green'
            : 'bg-[#1E1E2E] rounded-2xl rounded-bl-md'
        }`}
      >
        <p className={`text-sm leading-relaxed ${isMe ? 'text-[#0A0A0F]' : 'text-white'}`}>
          {message.content}
        </p>
        <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
          <span className={`text-[10px] ${isMe ? 'text-[#0A0A0F]/60' : 'text-[#6B6B7B]'}`}>
            {message.timestamp}
          </span>
          {isMe && message.read && (
            <CheckCheck size={12} className="text-[#00D4FF]" />
          )}
        </div>
      </div>
    </div>
  );
}
