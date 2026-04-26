import { Home, Compass, PlusCircle, MessageCircle, User } from 'lucide-react';
import type { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  unreadMessages: number;
}

const tabs: { key: TabType; icon: typeof Home; label: string }[] = [
  { key: 'home', icon: Home, label: 'الرئيسية' },
  { key: 'discover', icon: Compass, label: 'اكتشف' },
  { key: 'create', icon: PlusCircle, label: 'أنشئ' },
  { key: 'messages', icon: MessageCircle, label: 'رسائل' },
  { key: 'profile', icon: User, label: 'أنا' },
];

export default function BottomNav({ activeTab, onTabChange, unreadMessages }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-dark border-t border-white/5 safe-area-bottom">
      <div className="flex items-center justify-around h-[60px] max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          const isCreate = tab.key === 'create';
          const isMessages = tab.key === 'messages';

          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`relative flex flex-col items-center justify-center w-14 h-14 tap-highlight-transparent transition-transform duration-150 active:scale-90 ${
                isCreate ? '-mt-5' : ''
              }`}
            >
              {isCreate ? (
                <div className="w-12 h-12 rounded-full gradient-neon flex items-center justify-center shadow-neon-pink">
                  <Icon size={24} className="text-white" strokeWidth={2.5} />
                </div>
              ) : (
                <>
                  <Icon
                    size={24}
                    className={isActive ? 'gradient-text' : 'text-[#6B6B7B]'}
                    strokeWidth={isActive ? 2.5 : 1.5}
                  />
                  <span
                    className={`text-[10px] mt-0.5 font-medium ${
                      isActive ? 'gradient-text' : 'text-[#6B6B7B]'
                    }`}
                  >
                    {tab.label}
                  </span>
                  {isMessages && unreadMessages > 0 && (
                    <span className="absolute -top-0.5 left-2/3 min-w-[18px] h-[18px] px-1 rounded-full bg-[#00F5A0] text-[#0A0A0F] text-[10px] font-bold flex items-center justify-center">
                      {unreadMessages}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
