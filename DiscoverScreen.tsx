import { useState } from 'react';
import { Search, TrendingUp, Flame } from 'lucide-react';
import TweetCard from '../components/TweetCard';
import { trendingTopics, suggestedUsers, posts } from '../data';

interface DiscoverScreenProps {
  onUserClick: (userId: string) => void;
}

export default function DiscoverScreen({ onUserClick }: DiscoverScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');

  const categories = ['الكل', 'رياضة', 'طعام', 'سفر', 'موسيقى', 'تقنية', 'فن'];

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-3 pb-2 bg-[#0A0A0F]/90 backdrop-blur-md z-10 sticky top-0">
        <div className="relative">
          <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B7B]" />
          <input
            type="text"
            placeholder="بحث في سوبر آب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pr-12 pl-4 bg-[#1E1E2E] border border-white/10 rounded-full text-white text-sm placeholder:text-[#6B6B7B] focus:border-[#00D4FF] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <Flame size={20} className="text-[#FF6B35]" />
            <h2 className="text-white font-bold text-lg">مواضيع ترند</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all tap-highlight-transparent ${
                  activeCategory === cat
                    ? 'gradient-neon text-white'
                    : 'bg-[#1E1E2E] text-[#6B6B7B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 px-4 mb-6">
          {trendingTopics
            .filter((t) => activeCategory === 'الكل' || t.category === activeCategory)
            .map((topic) => (
              <div
                key={topic.id}
                className="relative rounded-xl overflow-hidden aspect-[3/2] cursor-pointer tap-highlight-transparent"
              >
                <img
                  src={topic.image}
                  alt={topic.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-2 right-2 left-2">
                  <div className="flex items-center gap-1 mb-0.5">
                    <TrendingUp size={12} className="text-[#FF6B35]" />
                    <span className="text-[#FF6B35] text-[10px] font-bold">{topic.category}</span>
                  </div>
                  <p className="text-white text-xs font-bold truncate">{topic.title}</p>
                  <p className="text-[#A0A0B0] text-[10px]">
                    {topic.posts.toLocaleString()} منشور
                  </p>
                </div>
              </div>
            ))}
        </div>

        <div className="px-4 mb-4">
          <h2 className="text-white font-bold text-lg mb-3">أشخاص مقترحون</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {suggestedUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => onUserClick(user.id)}
                className="flex flex-col items-center gap-2 bg-[#12121A] rounded-xl p-4 min-w-[140px] tap-highlight-transparent"
              >
                <div className="story-ring w-14 h-14">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-[50px] h-[50px] rounded-full object-cover"
                  />
                </div>
                <span className="text-white text-sm font-bold">{user.name}</span>
                <span className="text-[#6B6B7B] text-xs">{user.handle}</span>
                <span className="text-[#A0A0B0] text-[10px]">{user.followers?.toLocaleString()} متابع</span>
                <div className="px-4 py-1.5 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] text-xs font-bold">
                  متابعة
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 mb-2">
          <h2 className="text-white font-bold text-lg mb-2">منشورات شائعة</h2>
        </div>
        {posts.slice(0, 2).map((post) => (
          <TweetCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
