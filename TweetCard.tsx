import { Heart, MessageCircle, Repeat2, Share } from 'lucide-react';
import { useState } from 'react';
import type { Post } from '../types';

interface TweetCardProps {
  post: Post;
}

export default function TweetCard({ post }: TweetCardProps) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const formatNumber = (n: number) => {
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toString();
  };

  return (
    <div className="px-4 py-3 border-b border-white/5">
      <div className="flex gap-3">
        <img
          src={post.user.avatar}
          alt={post.user.name}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0 bg-[#12121A]"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-white font-bold text-sm">{post.user.name}</span>
            <span className="text-[#6B6B7B] text-sm">{post.user.handle}</span>
            <span className="text-[#6B6B7B] text-sm">·</span>
            <span className="text-[#6B6B7B] text-sm">{post.timestamp}</span>
          </div>
          <p className="text-white/90 text-sm mt-1 leading-relaxed">{post.content}</p>
          {post.images && post.images[0] && (
            <img
              src={post.images[0]}
              alt=""
              className="mt-2 rounded-xl w-full h-48 object-cover"
            />
          )}
          <div className="flex items-center justify-between mt-3 text-[#6B6B7B]">
            <button className="flex items-center gap-1.5 tap-highlight-transparent transition-colors hover:text-[#00D4FF]">
              <MessageCircle size={18} />
              <span className="text-xs">{formatNumber(post.comments)}</span>
            </button>
            <button className="flex items-center gap-1.5 tap-highlight-transparent transition-colors hover:text-[#00F5A0]">
              <Repeat2 size={18} />
              <span className="text-xs">{formatNumber(post.shares)}</span>
            </button>
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 tap-highlight-transparent transition-colors ${
                liked ? 'text-[#FF2D78]' : 'hover:text-[#FF2D78]'
              }`}
            >
              <Heart size={18} className={liked ? 'fill-[#FF2D78]' : ''} />
              <span className="text-xs">{formatNumber(likeCount)}</span>
            </button>
            <button className="flex items-center gap-1.5 tap-highlight-transparent transition-colors hover:text-[#00D4FF]">
              <Share size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
