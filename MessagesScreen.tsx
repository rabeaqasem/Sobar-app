import { useState } from 'react';
import { Search, Edit3, Pin } from 'lucide-react';
import ChatListItem from '../components/ChatListItem';
import { chats } from '../data';

interface MessagesScreenProps {
  onChatClick: (chatId: string) => void;
}

export default function MessagesScreen({ onChatClick }: MessagesScreenProps) {
  const [tab, setTab] = useState<'all' | 'unread' | 'groups'>('all');

  const filteredChats = chats.filter((c) => {
    if (tab === 'unread') return c.unread > 0;
    if (tab === 'groups') return false;
    return true;
  });

  const pinnedChats = filteredChats.filter((c) => c.pinned);
  const normalChats = filteredChats.filter((c) => !c.pinned);

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-3 pb-2 bg-[#0A0A0F]/90 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-white">الرسائل</h1>
          <div className="flex items-center gap-3">
            <button className="tap-highlight-transparent">
              <Search size={22} className="text-white" />
            </button>
            <button className="tap-highlight-transparent">
              <Edit3 size={22} className="text-[#00F5A0]" />
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          {[
            { key: 'all' as const, label: 'الكل' },
            { key: 'unread' as const, label: 'غير مقروء' },
            { key: 'groups' as const, label: 'مجموعات' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all tap-highlight-transparent ${
                tab === t.key ? 'gradient-neon text-white' : 'bg-[#1E1E2E] text-[#6B6B7B]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        {pinnedChats.length > 0 && (
          <div className="mb-2">
            <div className="flex items-center gap-1 px-4 py-2 text-[#6B6B7B]">
              <Pin size={12} />
              <span className="text-xs font-medium">مثبتة</span>
            </div>
            {pinnedChats.map((chat) => (
              <ChatListItem key={chat.id} chat={chat} onClick={() => onChatClick(chat.id)} />
            ))}
          </div>
        )}

        {normalChats.map((chat) => (
          <ChatListItem key={chat.id} chat={chat} onClick={() => onChatClick(chat.id)} />
        ))}

        {tab === 'groups' && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 rounded-full bg-[#1E1E2E] flex items-center justify-center mb-4">
              <Edit3 size={28} className="text-[#6B6B7B]" />
            </div>
            <p className="text-[#6B6B7B] text-sm">لا توجد مجموعات بعد</p>
            <button className="mt-3 px-6 py-2 rounded-full gradient-neon text-white text-sm font-bold tap-highlight-transparent">
              إنشاء مجموعة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
