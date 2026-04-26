import { ChevronLeft, Heart, MessageCircle, UserPlus, AtSign, Check } from 'lucide-react';
import { notifications } from '../data';

interface NotificationsScreenProps {
  onBack: () => void;
}

const typeConfig: Record<string, { icon: typeof Heart; color: string; bg: string }> = {
  like: { icon: Heart, color: 'text-[#FF2D78]', bg: 'bg-[#FF2D78]/20' },
  comment: { icon: MessageCircle, color: 'text-[#00D4FF]', bg: 'bg-[#00D4FF]/20' },
  follow: { icon: UserPlus, color: 'text-[#00F5A0]', bg: 'bg-[#00F5A0]/20' },
  mention: { icon: AtSign, color: 'text-[#FFB800]', bg: 'bg-[#FFB800]/20' },
};

export default function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  return (
    <div className="fixed inset-0 z-[85] bg-[#0A0A0F] flex flex-col animate-slide-in-right">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#0A0A0F]/90 backdrop-blur-md border-b border-white/5 z-10">
        <button onClick={onBack} className="tap-highlight-transparent">
          <ChevronLeft size={24} className="text-white" />
        </button>
        <h1 className="text-white font-bold text-lg flex-1">الإشعارات</h1>
        <button className="tap-highlight-transparent flex items-center gap-1">
          <Check size={16} className="text-[#00F5A0]" />
          <span className="text-[#00F5A0] text-xs">تحديد الكل</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-4">
        <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
          {['الكل', 'الإعجابات', 'التعليقات', 'المتابعون'].map((cat) => (
            <button
              key={cat}
              className="px-4 py-1.5 rounded-full bg-[#1E1E2E] text-[#6B6B7B] text-xs font-bold whitespace-nowrap tap-highlight-transparent"
            >
              {cat}
            </button>
          ))}
        </div>

        {notifications.map((notif) => {
          const config = typeConfig[notif.type] || typeConfig.like;
          const Icon = config.icon;

          return (
            <div
              key={notif.id}
              className={`flex items-start gap-3 px-4 py-3 border-b border-white/5 ${
                !notif.read ? 'bg-[#FF2D78]/5' : ''
              }`}
            >
              <div className="relative flex-shrink-0 self-start">
                <img
                  src={notif.user.avatar}
                  alt={notif.user.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div
                  className={`absolute -bottom-1 -left-1 w-5 h-5 rounded-full ${config.bg} flex items-center justify-center`}
                >
                  <Icon size={12} className={config.color} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm">
                  <span className="font-bold">{notif.user.name}</span>{' '}
                  <span className="text-[#A0A0B0]">{notif.content}</span>
                </p>
                <p className="text-[#6B6B7B] text-xs mt-0.5">{notif.timestamp}</p>
              </div>
              {notif.postImage && (
                <img
                  src={notif.postImage}
                  alt=""
                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                />
              )}
              {notif.type === 'follow' && (
                <button className="flex-shrink-0 px-4 py-1.5 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] text-xs font-bold tap-highlight-transparent">
                  متابعة
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
