import type { Story } from '../types';

interface StoryAvatarProps {
  story: Story;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  showName?: boolean;
  isOnline?: boolean;
}

export default function StoryAvatar({ story, size = 'md', onClick, showName = true, isOnline = false }: StoryAvatarProps) {
  const sizeClasses = {
    sm: { wrapper: 'w-10 h-10', image: 'w-9 h-9' },
    md: { wrapper: 'w-16 h-16', image: 'w-[58px] h-[58px]' },
    lg: { wrapper: 'w-20 h-20', image: 'w-[74px] h-[74px]' },
  };

  const s = sizeClasses[size];
  const ringClass = story.viewed ? 'story-ring-viewed' : 'story-ring';

  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 tap-highlight-transparent">
      <div className={`${s.wrapper} ${ringClass} relative flex-shrink-0`}>
        <img
          src={story.user.avatar}
          alt={story.user.name}
          className={`${s.image} rounded-full object-cover bg-[#12121A]`}
        />
        {isOnline && (
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#00F5A0] rounded-full border-2 border-[#0A0A0F]" />
        )}
      </div>
      {showName && (
        <span className="text-[11px] text-[#A0A0B0] font-medium truncate max-w-[60px]">
          {story.user.name}
        </span>
      )}
    </button>
  );
}
