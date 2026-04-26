import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
  onUserClick?: (userId: string) => void;
}

export default function PostCard({ post, onUserClick }: PostCardProps) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [currentImage, setCurrentImage] = useState(0);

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
    <div className="bg-[#12121A] rounded-2xl mb-4 overflow-hidden">
      <div className="flex items-center justify-between p-3">
        <button
          onClick={() => onUserClick?.(post.user.id)}
          className="flex items-center gap-3 tap-highlight-transparent"
        >
          <div className="story-ring w-11 h-11">
            <img
              src={post.user.avatar}
              alt={post.user.name}
              className="w-[38px] h-[38px] rounded-full object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-white font-bold text-sm">{post.user.name}</span>
            <span className="text-[#6B6B7B] text-xs">{post.timestamp}</span>
          </div>
        </button>
        <button className="tap-highlight-transparent p-2">
          <MoreHorizontal size={20} className="text-[#6B6B7B]" />
        </button>
      </div>

      <p className="text-white/90 text-sm px-4 mb-3 leading-relaxed">{post.content}</p>

      {post.images && post.images.length > 0 && (
        <div className="relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {post.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="w-full h-64 object-cover snap-start flex-shrink-0"
                onClick={() => setCurrentImage(i)}
              />
            ))}
          </div>
          {post.images.length > 1 && (
            <div className="absolute top-2 right-2 bg-black/60 rounded-full px-2 py-0.5">
              <span className="text-white text-xs">{currentImage + 1}/{post.images.length}</span>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-5">
          <button onClick={handleLike} className="flex items-center gap-1.5 tap-highlight-transparent transition-transform active:scale-90">
            <Heart
              size={24}
              className={liked ? 'text-[#FF2D78] fill-[#FF2D78]' : 'text-white'}
            />
            <span className="text-white text-sm">{formatNumber(likeCount)}</span>
          </button>
          <button className="flex items-center gap-1.5 tap-highlight-transparent transition-transform active:scale-90">
            <MessageCircle size={24} className="text-white" />
            <span className="text-white text-sm">{formatNumber(post.comments)}</span>
          </button>
          <button className="flex items-center gap-1.5 tap-highlight-transparent transition-transform active:scale-90">
            <Share2 size={24} className="text-[#00F5A0]" />
            <span className="text-white text-sm">{formatNumber(post.shares)}</span>
          </button>
        </div>
        <button onClick={() => setSaved(!saved)} className="tap-highlight-transparent transition-transform active:scale-90">
          <Bookmark
            size={24}
            className={saved ? 'text-[#FFB800] fill-[#FFB800]' : 'text-white'}
          />
        </button>
      </div>
    </div>
  );
}
