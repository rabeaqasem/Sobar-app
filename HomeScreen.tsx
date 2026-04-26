import { useState, useRef } from 'react';
import { Search, Bell, Plus } from 'lucide-react';
import StoryAvatar from '../components/StoryAvatar';
import VideoCard from '../components/VideoCard';
import PostCard from '../components/PostCard';
import { stories, videoPosts, posts } from '../data';

interface HomeScreenProps {
  onNotifications: () => void;
  onUserClick: (userId: string) => void;
}

export default function HomeScreen({ onNotifications, onUserClick }: HomeScreenProps) {
  const [feedTab, setFeedTab] = useState<'foryou' | 'following'>('foryou');
  const [feedType, setFeedType] = useState<'video' | 'posts'>('video');
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="h-full flex flex-col">
      <header className="flex items-center justify-between px-4 py-3 bg-[#0A0A0F]/90 backdrop-blur-md z-10 sticky top-0">
        <button className="tap-highlight-transparent">
          <Search size={22} className="text-white" />
        </button>
        <h1
          className="text-xl font-bold gradient-text cursor-pointer"
          onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          سوبر آب
        </h1>
        <button onClick={onNotifications} className="relative tap-highlight-transparent">
          <Bell size={22} className="text-white" />
          <span className="absolute -top-1 -left-1 w-[18px] h-[18px] rounded-full bg-[#FF2D55] text-white text-[10px] font-bold flex items-center justify-center">
            5
          </span>
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide pb-20">
        <div className="flex gap-4 px-4 py-3 overflow-x-auto scrollbar-hide">
          <button className="flex flex-col items-center gap-1 flex-shrink-0 tap-highlight-transparent">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#00D4FF] flex items-center justify-center bg-[#1E1E2E]">
              <Plus size={24} className="text-[#00D4FF]" />
            </div>
            <span className="text-[11px] text-[#A0A0B0] font-medium">ستوري</span>
          </button>
          {stories.map((story) => (
            <div key={story.id} className="flex-shrink-0">
              <StoryAvatar
                story={story}
                size="md"
                isOnline={story.user.isOnline}
                onClick={() => onUserClick(story.user.id)}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-0 px-4 mb-3">
          <button
            onClick={() => setFeedTab('foryou')}
            className={`flex-1 py-2 text-sm font-bold text-center border-b-2 transition-all tap-highlight-transparent ${
              feedTab === 'foryou'
                ? 'text-white border-[#FF2D78]'
                : 'text-[#6B6B7B] border-transparent'
            }`}
          >
            لك
          </button>
          <button
            onClick={() => setFeedTab('following')}
            className={`flex-1 py-2 text-sm font-bold text-center border-b-2 transition-all tap-highlight-transparent ${
              feedTab === 'following'
                ? 'text-white border-[#FF2D78]'
                : 'text-[#6B6B7B] border-transparent'
            }`}
          >
            متابعون
          </button>
        </div>

        <div className="flex items-center justify-center gap-3 px-4 mb-3">
          <button
            onClick={() => setFeedType('video')}
            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all tap-highlight-transparent ${
              feedType === 'video' ? 'gradient-neon text-white' : 'bg-[#1E1E2E] text-[#6B6B7B]'
            }`}
          >
            فيديوهات
          </button>
          <button
            onClick={() => setFeedType('posts')}
            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all tap-highlight-transparent ${
              feedType === 'posts' ? 'gradient-neon text-white' : 'bg-[#1E1E2E] text-[#6B6B7B]'
            }`}
          >
            منشورات
          </button>
        </div>

        {feedType === 'video' ? (
          <div className="snap-y snap-mandatory">
            {videoPosts.map((post) => (
              <VideoCard key={post.id} post={post} onUserClick={onUserClick} />
            ))}
          </div>
        ) : (
          <div className="px-4 space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onUserClick={onUserClick} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
