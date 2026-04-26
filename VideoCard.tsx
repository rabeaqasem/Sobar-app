import { useState, useRef } from 'react';
import { Heart, MessageCircle, Share2, Music, Bookmark, MoreHorizontal } from 'lucide-react';
import type { Post } from '../types';

interface VideoCardProps {
  post: Post;
  onUserClick?: (userId: string) => void;
}

export default function VideoCard({ post, onUserClick }: VideoCardProps) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showHeart, setShowHeart] = useState(false);
  const doubleTapRef = useRef<number>(0);

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - doubleTapRef.current < 300) {
      if (!liked) {
        setLiked(true);
        setLikeCount((c) => c + 1);
      }
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 800);
    }
    doubleTapRef.current = now;
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const formatNumber = (n: number) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toString();
  };

  return (
    <div className="relative w-full h-[70vh] flex-shrink-0 snap-start">
      <div
        className="absolute inset-0 bg-cover bg-center cursor-pointer"
        style={{ backgroundImage: `url(${post.video})` }}
        onClick={handleDoubleTap}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </div>

      {showHeart && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <Heart
            size={120}
            className="text-[#FF2D78] fill-[#FF2D78] animate-like-bounce drop-shadow-2xl"
          />
        </div>
      )}

      <div className="absolute right-3 bottom-20 flex flex-col items-center gap-5 z-10">
        <button onClick={() => onUserClick?.(post.user.id)} className="relative tap-highlight-transparent">
          <div className="story-ring w-12 h-12">
            <img
              src={post.user.avatar}
              alt={post.user.name}
              className="w-[42px] h-[42px] rounded-full object-cover"
            />
          </div>
        </button>

        <button onClick={handleLike} className="flex flex-col items-center gap-0.5 tap-highlight-transparent transition-transform active:scale-90">
          <Heart
            size={32}
            className={liked ? 'text-[#FF2D78] fill-[#FF2D78]' : 'text-white'}
            strokeWidth={2}
          />
          <span className="text-white text-xs font-medium">{formatNumber(likeCount)}</span>
        </button>

        <button className="flex flex-col items-center gap-0.5 tap-highlight-transparent transition-transform active:scale-90">
          <MessageCircle size={32} className="text-white" strokeWidth={2} />
          <span className="text-white text-xs font-medium">{formatNumber(post.comments)}</span>
        </button>

        <button className="flex flex-col items-center gap-0.5 tap-highlight-transparent transition-transform active:scale-90">
          <Share2 size={32} className="text-[#00F5A0]" strokeWidth={2} />
          <span className="text-white text-xs font-medium">{formatNumber(post.shares)}</span>
        </button>

        <button onClick={() => setSaved(!saved)} className="flex flex-col items-center gap-0.5 tap-highlight-transparent transition-transform active:scale-90">
          <Bookmark
            size={28}
            className={saved ? 'text-[#FFB800] fill-[#FFB800]' : 'text-white'}
            strokeWidth={2}
          />
        </button>

        <button className="tap-highlight-transparent transition-transform active:scale-90">
          <MoreHorizontal size={28} className="text-white" strokeWidth={2} />
        </button>
      </div>

      <div className="absolute left-4 right-20 bottom-6 z-10">
        <button
          onClick={() => onUserClick?.(post.user.id)}
          className="flex items-center gap-2 mb-2 tap-highlight-transparent"
        >
          <span className="text-white font-bold text-base">{post.user.name}</span>
          {post.user.isVerified && (
            <span className="text-[#00D4FF] text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </span>
          )}
        </button>
        <p className="text-white/90 text-sm mb-3 line-clamp-2 leading-relaxed">{post.content}</p>
        {post.music && (
          <div className="flex items-center gap-2">
            <Music size={14} className="text-white/80" />
            <span className="text-white/80 text-xs truncate max-w-[200px]">{post.music}</span>
          </div>
        )}
      </div>
    </div>
  );
}
