
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Navigation, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';

const COMPLEXES = [
  { id: '1', name: '초록마을 그린아파트 2단지', address: '서울시 강남구 삼성동 123-1', distance: '120m' },
  { id: '2', name: '에코빌리지 더 스테이', address: '서울시 강남구 삼성동 45-2', distance: '450m' },
  { id: '3', name: '숲세권 힐링 타운', address: '서울시 강남구 대치동 88-10', distance: '890m' }
];

const ComplexVerification: React.FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('gp_verified', 'true');
      localStorage.setItem('gp_complex', COMPLEXES.find(c => c.id === selected)?.name || '');
      navigate('/');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-in fade-in duration-500">
      <div className="mb-8 mt-10 px-2">
        <div className="w-14 h-14 bg-emerald-100 rounded-[1.5rem] flex items-center justify-center text-emerald-600 mb-6 shadow-sm shadow-emerald-100">
          <Building2 size={28} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight leading-tight">거주 단지 인증</h2>
        <p className="text-slate-500 font-medium leading-relaxed">
            배달 최적화 서비스를 위해<br />
            현재 계신 <span className="text-emerald-600 font-bold">아파트 단지</span>를 인증해주세요.
        </p>
      </div>

      <div className="relative mb-8 group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
        <input 
          type="text" 
          placeholder="단지 이름 또는 주소 검색"
          className="w-full pl-14 pr-14 py-5 bg-white border-2 border-transparent rounded-3xl shadow-sm focus:border-emerald-500 transition-all outline-none font-bold text-slate-800"
        />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-slate-50 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all">
          <Navigation size={18} />
        </button>
      </div>

      <div className="space-y-4 flex-1 px-1">
        <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">주변 추천 단지</p>
            <span className="text-[10px] font-bold text-emerald-600">GPS Active</span>
        </div>
        {COMPLEXES.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            className={`w-full p-6 rounded-[2rem] text-left transition-all border-2 flex items-center justify-between relative overflow-hidden ${
              selected === c.id 
                ? 'bg-emerald-50 border-emerald-500 shadow-lg shadow-emerald-500/10' 
                : 'bg-white border-white shadow-sm hover:border-slate-100'
            }`}
          >
            <div className="relative z-10">
              <p className={`font-black text-base ${selected === c.id ? 'text-emerald-800' : 'text-slate-800'} tracking-tight`}>{c.name}</p>
              <p className="text-xs text-slate-400 mt-1.5 font-medium">{c.address}</p>
            </div>
            <div className="flex flex-col items-end relative z-10">
                <span className={`text-[10px] font-black tracking-widest ${selected === c.id ? 'text-emerald-500' : 'text-slate-400'}`}>{c.distance}</span>
                {selected === c.id && <CheckCircle2 size={24} className="text-emerald-500 mt-2 animate-in zoom-in duration-300" />}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 px-2 pb-6">
        <button 
            disabled={!selected || loading}
            onClick={handleVerify}
            className="w-full bg-emerald-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-emerald-200 flex items-center justify-center space-x-3 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
        >
            <span>{loading ? '인증 중...' : '단지 인증 완료'}</span>
            {!loading && <ArrowRight size={22} />}
        </button>
        <p className="text-center text-[10px] text-slate-300 font-bold mt-4 uppercase tracking-tighter">Powered by Green Pot AI Location Engine</p>
      </div>
    </div>
  );
};

export default ComplexVerification;
