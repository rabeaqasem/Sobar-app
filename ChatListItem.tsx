import type { Chat } from '../types';

interface ChatListItemProps {
  chat: Chat;
  onClick: () => void;
}

export default function ChatListItem({ chat, onClick }: ChatListItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-3 tap-highlight-transparent hover:bg-white/5 transition-colors border-b border-white/5"
    >
      <div className="relative flex-shrink-0">
        <img
          src={chat.user.avatar}
          alt={chat.user.name}
          className="w-12 h-12 rounded-full object-cover bg-[#12121A]"
        />
        {chat.user.isOnline && (
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#00F5A0] rounded-full border-2 border-[#0A0A0F]" />
        )}
      </div>

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-sm truncate">{chat.user.name}</span>
          <span className="text-[#6B6B7B] text-xs flex-shrink-0 ml-2">{chat.timestamp}</span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-[#A0A0B0] text-sm truncate">{chat.lastMessage}</span>
          {chat.unread > 0 && (
            <span className="min-w-[20px] h-5 px-1 rounded-full bg-[#00F5A0] text-[#0A0A0F] text-xs font-bold flex items-center justify-center flex-shrink-0 ml-2">
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
