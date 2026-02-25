
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Users, Clock, MapPin, CheckCircle2, ShoppingCart, Loader2 } from 'lucide-react';
import { MOCK_POTS, CATEGORY_ICONS } from '../constants';
import { useToast } from '../App';

const PotDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const pot = MOCK_POTS.find(p => p.id === id) || MOCK_POTS[0];
  
  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);

  const progress = ((joined ? pot.currentParticipants + 1 : pot.currentParticipants) / pot.targetParticipants) * 100;

  const handleJoin = () => {
    setJoining(true);
    // Simulate API join
    setTimeout(() => {
        setJoining(false);
        setJoined(true);
        showToast(`"${pot.title}" 팟에 성공적으로 참여했습니다!`, 'success');
    }, 1500);
  };

  const handleShare = async () => {
    try {
        if (navigator.share) {
            await navigator.share({
                title: pot.title,
                text: `${pot.creator}님이 개설한 그린팟에 참여해보세요!`,
                url: window.location.href,
            });
        } else {
            // Fallback for clipboard
            await navigator.clipboard.writeText(window.location.href);
            showToast("링크가 클립보드에 복사되었습니다.", "info");
        }
    } catch (err) {
        console.error("Sharing failed", err);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex space-x-2">
            <button 
                onClick={handleShare}
                className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors"
            >
                <Share2 size={20} />
            </button>
        </div>
      </div>

      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex items-center space-x-3 mb-6">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                {CATEGORY_ICONS[pot.category]}
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-800 tracking-tight">{pot.title}</h2>
                <p className="text-xs text-slate-400 font-bold">개설자: {pot.creator}</p>
            </div>
        </div>

        <div className="space-y-6">
            <div>
                <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-slate-700 uppercase tracking-tighter">모집 현황</span>
                    <span className="text-sm font-black text-emerald-600">
                        {joined ? pot.currentParticipants + 1 : pot.currentParticipants} / {pot.targetParticipants} 명
                    </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${Math.min(100, progress)}%` }}
                    ></div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Clock size={18} className="text-slate-400" />
                    <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">마감 시간</p>
                        <p className="text-sm font-black text-slate-700">{pot.deadline}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">성공 확률</p>
                        <p className="text-sm font-black text-emerald-600">{pot.successProbability}%</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section className="bg-slate-900 rounded-[2.5rem] p-6 text-white shadow-xl">
          <h3 className="font-black text-sm mb-4 flex items-center tracking-tight">
              <MapPin size={16} className="mr-2 text-emerald-400" />
              배송 거점 안내
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-6 font-medium">
              해당 팟은 <span className="text-emerald-400 font-black underline">104동 공동 현관 라운지</span>에 위치한 스마트 보관함으로 배송됩니다.
          </p>
          <div className="aspect-video w-full bg-slate-800 rounded-2xl overflow-hidden relative group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=400" alt="Location" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-4 bg-emerald-500/90 rounded-full text-white shadow-2xl scale-110 group-hover:scale-125 transition-transform">
                      <MapPin size={24} />
                  </div>
              </div>
          </div>
      </section>

      <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-black text-slate-800 tracking-tight">참여자 목록</h3>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{joined ? pot.currentParticipants + 1 : pot.currentParticipants} Joined</span>
          </div>
          <div className="space-y-3">
              {[...Array(pot.currentParticipants)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                      <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-2xl bg-slate-100 overflow-hidden">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="Avatar" className="w-full h-full" />
                          </div>
                          <div>
                            <span className="text-sm font-black text-slate-800">그린 이웃 {i+1}</span>
                            <p className="text-[10px] text-emerald-600 font-bold">결제 완료</p>
                          </div>
                      </div>
                      <span className="text-[10px] bg-emerald-50 px-3 py-1.5 rounded-full text-emerald-600 font-black uppercase tracking-tighter">Verified</span>
                  </div>
              ))}
              {joined && (
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-500 shadow-md animate-in zoom-in duration-300">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-2xl bg-white border border-emerald-100 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Me" className="w-full h-full" />
                        </div>
                        <div>
                            <span className="text-sm font-black text-emerald-900">나 (참여함)</span>
                            <p className="text-[10px] text-emerald-600 font-bold">참여 승인됨</p>
                        </div>
                    </div>
                    <CheckCircle2 size={20} className="text-emerald-500" />
                </div>
              )}
          </div>
      </section>

      <div className="fixed bottom-24 left-4 right-4 max-w-md mx-auto z-40 px-2">
        <button 
            disabled={joined || joining}
            onClick={handleJoin}
            className={`w-full py-5 rounded-[2rem] font-black text-lg shadow-2xl flex items-center justify-center space-x-3 transition-all active:scale-95 ${
                joined ? 'bg-slate-200 text-slate-500 cursor-default' : 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700'
            }`}
        >
            {joining ? (
                <Loader2 className="animate-spin" size={24} />
            ) : (
                <>
                    <ShoppingCart size={22} />
                    <span>{joined ? '참여가 완료되었습니다' : '이 팟에 참여하기'}</span>
                </>
            )}
        </button>
      </div>
    </div>
  );
};

export default PotDetail;
