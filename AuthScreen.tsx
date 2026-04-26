import { useState } from 'react';
import { Phone, Mail, Zap } from 'lucide-react';

interface AuthScreenProps {
  onLogin: () => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="fixed inset-0 z-[90] bg-[#0A0A0F] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 rounded-2xl gradient-neon flex items-center justify-center shadow-neon-pink mb-6">
          <Zap size={40} className="text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-3xl font-bold gradient-text mb-2">سوبر آب</h1>
        <p className="text-[#6B6B7B] text-sm mb-8">كل التطبيقات في مكان واحد</p>

        <div className="flex w-full max-w-sm mb-6 bg-[#1E1E2E] rounded-xl p-1">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              tab === 'login' ? 'gradient-neon text-white shadow-neon-pink' : 'text-[#6B6B7B]'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              tab === 'register' ? 'gradient-neon text-white shadow-neon-pink' : 'text-[#6B6B7B]'
            }`}
          >
            حساب جديد
          </button>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <div className="relative">
            <Phone size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B7B]" />
            <input
              type="tel"
              placeholder="رقم الهاتف"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-12 pr-12 pl-4 bg-[#1E1E2E] border border-white/10 rounded-xl text-white text-sm placeholder:text-[#6B6B7B] focus:border-[#00D4FF] focus:outline-none transition-colors"
            />
          </div>

          <div className="relative">
            <Mail size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B7B]" />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 pr-12 pl-4 bg-[#1E1E2E] border border-white/10 rounded-xl text-white text-sm placeholder:text-[#6B6B7B] focus:border-[#00D4FF] focus:outline-none transition-colors"
            />
          </div>

          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 px-4 bg-[#1E1E2E] border border-white/10 rounded-xl text-white text-sm placeholder:text-[#6B6B7B] focus:border-[#00D4FF] focus:outline-none transition-colors"
          />

          <button
            onClick={onLogin}
            className="w-full h-12 gradient-neon rounded-xl text-white font-bold text-base shadow-neon-pink tap-highlight-transparent transition-transform active:scale-[0.98]"
          >
            {tab === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}
          </button>
        </div>

        <div className="flex items-center gap-3 w-full max-w-sm my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-[#6B6B7B] text-xs">أو</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="flex gap-4">
          <button
            onClick={onLogin}
            className="w-12 h-12 bg-[#1E1E2E] rounded-xl flex items-center justify-center tap-highlight-transparent transition-transform active:scale-90"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </button>
          <button
            onClick={onLogin}
            className="w-12 h-12 bg-[#1E1E2E] rounded-xl flex items-center justify-center tap-highlight-transparent transition-transform active:scale-90"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
          </button>
        </div>

        <p className="text-[#6B6B7B] text-xs mt-8 text-center">
          بالاستمرار أنت توافق على شروط الاستخدام وسياسة الخصوصية
        </p>
      </div>
    </div>
  );
}
