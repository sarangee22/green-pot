
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, CheckCircle2, Clock, MapPin, ChevronRight } from 'lucide-react';

const Activity: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">나의 활동</h2>
        <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md uppercase tracking-wider">Activity Log</span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '평균 성공률', val: '94%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '총 참여', val: '28회', color: 'text-slate-800', bg: 'bg-white' },
          { label: '취소/대기', val: '2회', color: 'text-amber-500', bg: 'bg-white' },
        ].map((item, idx) => (
          <div key={idx} className={`${item.bg} p-3 rounded-2xl shadow-sm border border-slate-100 text-center transition-all hover:shadow-md`}>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-1">{item.label}</p>
            <p className={`text-sm font-black ${item.color}`}>{item.val}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h3 className="font-black text-slate-800 text-sm tracking-tight flex items-center">
            <Clock size={16} className="mr-2 text-emerald-500" />
            진행 중인 활동
        </h3>
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-[2rem] p-6 text-white shadow-xl shadow-emerald-100 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-black border border-white/20 uppercase tracking-widest">In Delivery</span>
              <span className="text-xs font-black">도착 예정 20:45</span>
            </div>
            <h4 className="text-xl font-black mb-2 tracking-tight">BBQ 양념치킨 반반</h4>
            <div className="flex items-center space-x-2 text-white/70 text-xs mb-6 font-medium">
              <MapPin size={12} />
              <span>104동 공동 라운지 스마트 보관함</span>
            </div>
            <div className="flex items-center space-x-3">
                <button 
                  onClick={() => navigate('/tracking/1')}
                  className="flex-1 bg-white text-emerald-700 py-3 rounded-2xl font-black text-xs shadow-lg shadow-black/5 active:scale-95 transition-transform"
                >
                  위치 확인
                </button>
                <button 
                  onClick={() => navigate('/pot/1')}
                  className="flex-1 bg-emerald-500/50 backdrop-blur-md text-white py-3 rounded-2xl font-black text-xs border border-white/20 active:scale-95 transition-transform"
                >
                  주문 상세
                </button>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
            <h3 className="font-black text-slate-800 text-sm tracking-tight">과거 기록</h3>
            <button className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Filter</button>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              onClick={() => navigate('/pot/1')}
              className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                  <Package size={22} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800 tracking-tight">스타벅스 커피 배달</p>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5 tracking-tight">2023.10.{20-i} • {3+i}명 공동 참여</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-emerald-600 font-black flex items-center mb-1">
                  <CheckCircle2 size={12} className="mr-1" /> COMPLETED
                </span>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">0.4kg 절감</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Activity;
