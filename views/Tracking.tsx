
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, RefreshCw, CheckCircle2, Clock, Package, Loader2 } from 'lucide-react';
import { useToast } from '../App';

const Tracking: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showToast } = useToast();
  const [refreshing, setRefreshing] = useState(false);

  const STEPS = [
    { id: 1, label: '주문 확인', status: 'completed', time: '20:10' },
    { id: 2, label: '음식 준비 중', status: 'completed', time: '20:25' },
    { id: 3, label: '배송 시작', status: 'active', time: '20:38' },
    { id: 4, label: '그린 허브 도착 예정', status: 'pending', time: '20:45' },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    showToast("최신 위치 정보를 불러오는 중입니다...", "info");
    setTimeout(() => {
        setRefreshing(false);
        showToast("위치 정보가 업데이트되었습니다.");
    }, 1200);
  };

  const handleCall = () => {
    showToast("그린 허브 고객센터로 연결합니다.");
    window.location.href = "tel:02-1234-5678";
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">배송 추적</h2>
        </div>
        <button 
            onClick={handleRefresh}
            disabled={refreshing}
            className={`p-2 bg-emerald-50 text-emerald-600 rounded-full transition-all active:rotate-180 ${refreshing ? 'animate-spin' : ''}`}
        >
            <RefreshCw size={18} />
        </button>
      </div>

      {/* Map Placeholder */}
      <section className="relative h-64 bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-inner border border-slate-100 group">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
          alt="Map" 
          className={`w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 ${refreshing ? 'blur-sm scale-110' : ''}`}
        />
        <div className="absolute inset-0 bg-emerald-900/10 pointer-events-none"></div>
        
        {/* Animated Rider Marker */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
            <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-600/30 border-2 border-white">
                <Package size={20} />
            </div>
            <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-1"></div>
        </div>

        {/* Destination Marker */}
        <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
            <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white">
                <MapPin size={16} />
            </div>
            <p className="bg-slate-900 text-white text-[8px] font-black px-2 py-0.5 rounded-full mt-1 whitespace-nowrap">그린 허브 (104동)</p>
        </div>

        {refreshing && (
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
                <div className="bg-white p-4 rounded-3xl shadow-xl flex items-center space-x-3 border border-emerald-50">
                    <Loader2 className="animate-spin text-emerald-600" />
                    <span className="text-xs font-black text-slate-800">위치 수신 중</span>
                </div>
            </div>
        )}
      </section>

      {/* Info Card */}
      <section className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-50">
            <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-0.5">Estimated Arrival</p>
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter">오후 20:45 <span className="text-sm font-bold text-emerald-600 ml-1">정시 도착</span></h3>
            </div>
            <button 
                onClick={handleCall}
                className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2.5 rounded-2xl text-xs font-black active:scale-95 transition-transform hover:bg-emerald-600 transition-colors"
            >
                <Phone size={14} />
                <span>허브 연락</span>
            </button>
        </div>

        {/* Vertical Stepper */}
        <div className="space-y-6 pt-2">
            {STEPS.map((step, idx) => (
                <div key={step.id} className="relative flex items-center space-x-4">
                    {/* Line */}
                    {idx !== STEPS.length - 1 && (
                        <div className={`absolute left-4 top-8 w-0.5 h-6 ${step.status === 'completed' ? 'bg-emerald-500' : 'bg-slate-100'}`}></div>
                    )}
                    
                    {/* Circle */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 transition-all ${
                        step.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 
                        step.status === 'active' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-110' : 
                        'bg-slate-50 text-slate-300'
                    }`}>
                        {step.status === 'completed' ? <CheckCircle2 size={16} /> : 
                         step.status === 'active' ? <Clock size={16} className="animate-pulse" /> : 
                         <div className="w-2 h-2 bg-slate-300 rounded-full"></div>}
                    </div>

                    <div className="flex-1 flex justify-between items-center">
                        <p className={`text-sm font-black ${step.status === 'pending' ? 'text-slate-300' : 'text-slate-800'}`}>{step.label}</p>
                        <span className={`text-[10px] font-bold ${step.status === 'pending' ? 'text-slate-200' : 'text-slate-400'}`}>{step.time}</span>
                    </div>
                </div>
            ))}
        </div>
      </section>

      <div className="bg-emerald-50 rounded-2xl p-4 flex items-start space-x-3 border border-emerald-100">
        <MapPin className="text-emerald-600 mt-0.5 shrink-0" size={16} />
        <p className="text-[11px] text-emerald-800 font-medium leading-relaxed">
            해당 주문은 단지 내 거점 배송을 통해 <span className="font-bold underline">탄소 배출을 0.4kg 절감</span>했습니다. 104동 공동 라운지 스마트 보관함에서 수령해주세요.
        </p>
      </div>
    </div>
  );
};

export default Tracking;
