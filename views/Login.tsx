
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Github, Chrome, ArrowLeft, Loader2 } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('gp_auth', 'true');
      setLoading(false);
      navigate('/verify');
    }, 1500);
  };

  const handleSocialLogin = (platform: string) => {
    setSocialLoading(platform);
    // 실제 OAuth 흐름을 시뮬레이션합니다.
    setTimeout(() => {
      localStorage.setItem('gp_auth', 'true');
      setSocialLoading(null);
      navigate('/verify');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 animate-in fade-in duration-500">
      <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-8 text-slate-400 hover:text-emerald-600 transition-colors w-fit">
        <ArrowLeft size={24} />
      </button>

      <div className="mb-12">
        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 shadow-sm shadow-emerald-100">
          <Mail size={24} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">반가워요!</h2>
        <p className="text-slate-500 font-medium leading-relaxed">
          친환경 공동 배달 플랫폼,<br />
          <span className="text-emerald-600 font-bold">그린팟</span>에 로그인하세요.
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">이메일 주소</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="email" 
              placeholder="example@greenpot.com"
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-emerald-500 focus:bg-white transition-all outline-none font-medium"
            />
          </div>
        </div>

        <button 
          disabled={loading || !!socialLoading}
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-emerald-200 flex items-center justify-center space-x-2 active:scale-[0.98] transition-all disabled:opacity-70"
        >
          {loading ? <Loader2 className="animate-spin" /> : <span>로그인 / 회원가입</span>}
        </button>
      </form>

      <div className="relative my-10">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
        <div className="relative flex justify-center"><span className="bg-white px-4 text-xs font-bold text-slate-300 uppercase tracking-widest">또는</span></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => handleSocialLogin('google')}
          disabled={loading || !!socialLoading}
          className="flex items-center justify-center space-x-3 py-4 bg-white border-2 border-slate-100 rounded-2xl font-bold text-slate-700 hover:border-emerald-200 hover:text-emerald-600 active:scale-95 transition-all disabled:opacity-50"
        >
          {socialLoading === 'google' ? <Loader2 className="animate-spin w-5 h-5" /> : <Chrome size={20} />}
          <span>Google</span>
        </button>
        <button 
          onClick={() => handleSocialLogin('github')}
          disabled={loading || !!socialLoading}
          className="flex items-center justify-center space-x-3 py-4 bg-white border-2 border-slate-100 rounded-2xl font-bold text-slate-700 hover:border-emerald-200 hover:text-emerald-600 active:scale-95 transition-all disabled:opacity-50"
        >
          {socialLoading === 'github' ? <Loader2 className="animate-spin w-5 h-5" /> : <Github size={20} />}
          <span>Github</span>
        </button>
      </div>

      <p className="mt-auto text-center text-[11px] text-slate-400 leading-relaxed py-4">
        계속 진행함으로써 그린팟의 <span className="underline font-bold text-slate-500">이용약관</span> 및 <span className="underline font-bold text-slate-500">개인정보처리방침</span>에 동의하게 됩니다.
      </p>
    </div>
  );
};

export default Login;
