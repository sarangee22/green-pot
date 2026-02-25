
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, LogOut, Shield, ChevronRight, CreditCard, Heart, HelpCircle } from 'lucide-react';
import { useToast } from '../App';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const complex = localStorage.getItem('gp_complex') || '초록마을 2단지';

  const handleLogout = () => {
    localStorage.clear();
    showToast("로그아웃 되었습니다. 다시 접속해주세요.", "info");
    setTimeout(() => {
        window.location.reload();
    }, 1000);
  };

  const handleMenuItem = (label: string) => {
    showToast(`"${label}" 페이지는 현재 준비 중입니다.`);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">내 정보</h2>
        <button onClick={() => navigate('/settings')} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
          <Settings size={20} />
        </button>
      </div>

      <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-[2rem] flex items-center justify-center border-4 border-white shadow-xl overflow-hidden group">
            <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Avatar" 
                className="w-full h-full group-hover:scale-110 transition-transform" 
            />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tighter">최지구 님</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{complex}</p>
            <div className="mt-2 flex items-center space-x-1 bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full w-fit">
              <Shield size={12} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-tighter">Earth Guardian Lv. 5</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
            <p className="text-[10px] text-slate-400 font-black uppercase mb-1 tracking-widest">참여 횟수</p>
            <p className="text-2xl font-black text-slate-800 tracking-tighter">42회</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
            <p className="text-[10px] text-slate-400 font-black uppercase mb-1 tracking-widest">누적 절감액</p>
            <p className="text-2xl font-black text-emerald-600 tracking-tighter">₩84,500</p>
          </div>
        </div>
      </section>

      <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
        {[
          { icon: <CreditCard className="text-blue-500" />, label: '결제 수단 관리', extra: '카드 2개' },
          { icon: <Heart className="text-red-500" />, label: '즐겨찾기 메뉴', extra: '8개' },
          { icon: <HelpCircle className="text-amber-500" />, label: '자주 묻는 질문', extra: '' },
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => handleMenuItem(item.label)}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-11 h-11 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                {item.icon}
              </div>
              <span className="font-black text-slate-800 text-sm">{item.label}</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-[10px] text-slate-400 font-bold uppercase">{item.extra}</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
            </div>
          </button>
        ))}
      </div>

      <button 
        onClick={handleLogout}
        className="w-full flex items-center justify-center space-x-3 p-6 bg-white rounded-[2rem] text-red-500 font-black border border-red-50 hover:bg-red-50 transition-colors active:scale-95"
      >
        <LogOut size={20} />
        <span>로그아웃</span>
      </button>

      <div className="text-center space-y-2 py-4">
        <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest">Version 1.2.4 (Build 450)</p>
        <p className="text-[10px] text-slate-300 font-bold tracking-tight">Developed with ❤️ for Earth</p>
      </div>
    </div>
  );
};

export default Profile;
