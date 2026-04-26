import { useState } from 'react';
import { Settings, Grid3X3, Bookmark, Heart } from 'lucide-react';
import { currentUser, posts } from '../data';

export default function ProfileScreen() {
  const [tab, setTab] = useState<'posts' | 'saved' | 'liked'>('posts');

  const profileTabs = [
    { key: 'posts' as const, icon: Grid3X3, label: 'المنشورات' },
    { key: 'saved' as const, icon: Bookmark, label: 'المحفوظات' },
    { key: 'liked' as const, icon: Heart, label: 'الإعجابات' },
  ];

  const allPosts = posts.filter((p) => p.images && p.images.length > 0);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        <div className="relative">
          <div className="h-36 bg-gradient-to-r from-[#FF2D78] via-[#FF6B35] to-[#00D4FF] rounded-b-3xl" />
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
            <div className="story-ring w-24 h-24">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-[90px] h-[90px] rounded-full object-cover bg-[#12121A]"
              />
            </div>
          </div>
          <button className="absolute top-3 left-4 tap-highlight-transparent">
            <Settings size={24} className="text-white" />
          </button>
        </div>

        <div className="pt-12 pb-4 px-4 text-center">
          <h2 className="text-white font-bold text-xl">{currentUser.name}</h2>
          <p className="text-[#6B6B7B] text-sm mt-1">{currentUser.bio}</p>

          <div className="flex items-center justify-center gap-8 mt-4">
            <div className="text-center">
              <p className="text-white font-bold text-lg">{currentUser.posts}</p>
              <p className="text-[#6B6B7B] text-xs">منشورات</p>
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-lg">{currentUser.followers?.toLocaleString()}</p>
              <p className="text-[#6B6B7B] text-xs">متابعون</p>
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-lg">{currentUser.following}</p>
              <p className="text-[#6B6B7B] text-xs">متابعون</p>
            </div>
          </div>

          <div className="flex gap-3 mt-4 justify-center">
            <button className="px-8 py-2 rounded-full gradient-neon text-white text-sm font-bold shadow-neon-pink tap-highlight-transparent">
              تعديل البروفايل
            </button>
          </div>
        </div>

        <div className="flex items-center justify-around border-b border-white/10 mt-2">
          {profileTabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 py-3 px-4 border-b-2 transition-all tap-highlight-transparent ${
                  tab === t.key ? 'border-[#FF2D78] text-white' : 'border-transparent text-[#6B6B7B]'
                }`}
              >
                <Icon size={18} />
                <span className="text-xs font-bold">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-0.5 p-0.5">
          {tab === 'posts' &&
            allPosts.map((post) =>
              post.images?.map((img, i) => (
                <img
                  key={`${post.id}-${i}`}
                  src={img}
                  alt=""
                  className="aspect-square object-cover bg-[#12121A]"
                />
              ))
            )}

          {tab === 'saved' && (
            <div className="col-span-3 flex flex-col items-center justify-center py-20">
              <Bookmark size={48} className="text-[#6B6B7B] mb-4" />
              <p className="text-[#6B6B7B] text-sm">لا توجد محفوظات بعد</p>
            </div>
          )}

          {tab === 'liked' && (
            <div className="col-span-3 flex flex-col items-center justify-center py-20">
              <Heart size={48} className="text-[#6B6B7B] mb-4" />
              <p className="text-[#6B6B7B] text-sm">لا توجد إعجابات بعد</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
