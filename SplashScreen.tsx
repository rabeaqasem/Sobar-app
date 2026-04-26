import { useEffect, useRef } from 'react';
import { Zap } from 'lucide-react';
import gsap from 'gsap';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 300);
      },
    });

    tl.fromTo(
      logoRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
    )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.2'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        '-=0.2'
      );

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#0A0A0F] flex flex-col items-center justify-center">
      <div ref={logoRef} className="w-28 h-28 rounded-3xl gradient-neon flex items-center justify-center shadow-neon-pink mb-6">
        <Zap size={56} className="text-white" strokeWidth={2.5} />
      </div>
      <div ref={textRef}>
        <h1 className="text-4xl font-bold gradient-text">سوبر آب</h1>
      </div>
      <div ref={subtitleRef} className="mt-3">
        <p className="text-[#6B6B7B] text-sm">كل التطبيقات في مكان واحد</p>
      </div>
    </div>
  );
}
