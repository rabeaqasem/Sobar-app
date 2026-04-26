import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Phone, Video, MoreVertical, Smile, Paperclip, Send } from 'lucide-react';
import MessageBubble from '../components/MessageBubble';
import { messages as msgsData } from '../data';
import { users } from '../data';

interface ChatScreenProps {
  chatId: string;
  onBack: () => void;
}

export default function ChatScreen({ chatId, onBack }: ChatScreenProps) {
  const [messages, setMessages] = useState(msgsData[chatId] || []);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const user = users.find((u) => {
    const chatMsgs = msgsData[chatId];
    if (!chatMsgs) return false;
    const firstMsg = chatMsgs[0];
    return firstMsg && firstMsg.senderId !== 'me' && u.id === firstMsg.senderId;
  }) || users[0];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg = {
      id: `new-${Date.now()}`,
      senderId: 'me',
      content: inputText.trim(),
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'text' as const,
    };
    setMessages([...messages, newMsg]);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-[85] bg-[#0A0A0F] flex flex-col animate-slide-in-right">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#0A0A0F]/90 backdrop-blur-md border-b border-white/5 z-10">
        <button onClick={onBack} className="tap-highlight-transparent">
          <ChevronLeft size={24} className="text-white" />
        </button>
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          {user.isOnline && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#00F5A0] rounded-full border-2 border-[#0A0A0F]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm truncate">{user.name}</p>
          <p className="text-[#00F5A0] text-xs">
            {user.isOnline ? 'متصل الآن' : user.lastSeen || 'غير متصل'}
          </p>
        </div>
        <button className="tap-highlight-transparent">
          <Phone size={20} className="text-[#00F5A0]" />
        </button>
        <button className="tap-highlight-transparent">
          <Video size={20} className="text-[#00D4FF]" />
        </button>
        <button className="tap-highlight-transparent">
          <MoreVertical size={20} className="text-white" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide space-y-2">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isMe={msg.senderId === 'me'} />
        ))}
      </div>

      <div className="px-4 py-3 bg-[#0A0A0F] border-t border-white/5">
        <div className="flex items-center gap-2">
          <button className="tap-highlight-transparent p-2">
            <Paperclip size={20} className="text-[#6B6B7B]" />
          </button>
          <button className="tap-highlight-transparent p-2">
            <Smile size={20} className="text-[#FFB800]" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اكتب رسالة..."
            className="flex-1 h-10 px-4 bg-[#1E1E2E] border border-white/10 rounded-full text-white text-sm placeholder:text-[#6B6B7B] focus:border-[#00F5A0] focus:outline-none transition-colors"
          />
          <button
            onClick={handleSend}
            className={`w-10 h-10 rounded-full flex items-center justify-center tap-highlight-transparent transition-all ${
              inputText.trim()
                ? 'gradient-green-blue shadow-neon-green'
                : 'bg-[#1E1E2E]'
            }`}
          >
            <Send size={18} className={inputText.trim() ? 'text-[#0A0A0F]' : 'text-[#6B6B7B]'} />
          </button>
        </div>
      </div>
    </div>
  );
}
