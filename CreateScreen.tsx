import { useState } from 'react';
import { Zap, Flashlight, Smile, Clock, RotateCcw, X, Camera, Radio } from 'lucide-react';

interface CreateScreenProps {
  onClose: () => void;
}

export default function CreateScreen({ onClose }: CreateScreenProps) {
  const [mode, setMode] = useState<'photo' | 'video' | 'live'>('video');

  return (
    <div className="fixed inset-0 z-[80] bg-black flex flex-col">
      <div className="flex items-center justify-between p-4 z-10">
        <button onClick={onClose} className="tap-highlight-transparent">
          <X size={28} className="text-white" />
        </button>
        <div className="flex gap-4">
          <button className="tap-highlight-transparent">
            <Flashlight size={24} className="text-white" />
          </button>
          <button className="tap-highlight-transparent">
            <Smile size={24} className="text-white" />
          </button>
          <button className="tap-highlight-transparent">
            <Clock size={24} className="text-white" />
          </button>
          <button className="tap-highlight-transparent">
            <RotateCcw size={24} className="text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF2D78]/20 via-[#FF6B35]/10 to-[#00D4FF]/20" />
        <div className="text-center z-10">
          <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center mb-4 mx-auto">
            <Zap size={48} className="text-white/60" />
          </div>
          <p className="text-white/60 text-lg mb-2">وضع الكاميرا</p>
          <p className="text-[#6B6B7B] text-sm">اختر نوع المحتوى من الأسفل</p>
        </div>
      </div>

      <div className="p-6 pb-8">
        <div className="flex items-center justify-center gap-8 mb-6">
          <button
            onClick={() => setMode('photo')}
            className={`flex flex-col items-center gap-1 tap-highlight-transparent ${
              mode === 'photo' ? 'text-white' : 'text-[#6B6B7B]'
            }`}
          >
            <Camera size={24} />
            <span className="text-xs">صورة</span>
          </button>

          <button
            onClick={() => setMode('video')}
            className={`relative tap-highlight-transparent ${mode === 'video' ? '' : ''}`}
          >
            <div className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center">
              <div className={`w-16 h-16 rounded-full ${mode === 'video' ? 'bg-[#FF2D78]' : 'bg-white'}`} />
            </div>
          </button>

          <button
            onClick={() => setMode('live')}
            className={`flex flex-col items-center gap-1 tap-highlight-transparent ${
              mode === 'live' ? 'text-white' : 'text-[#6B6B7B]'
            }`}
          >
            <Radio size={24} />
            <span className="text-xs">بث مباشر</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-6">
          {mode === 'live' && (
            <div className="flex items-center gap-2 bg-[#FF2D55]/20 px-4 py-2 rounded-full">
              <Radio size={16} className="text-[#FF2D55] animate-pulse" />
              <span className="text-[#FF2D55] text-sm font-bold">LIVE</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
