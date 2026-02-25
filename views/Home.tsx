
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, TrendingUp, Users, Clock, Leaf, ChevronRight, MapPin, Zap } from 'lucide-react';
import { MOCK_POTS, CATEGORY_ICONS } from '../constants';
import { getAIPotRecommendation } from '../services/geminiService';
import { Category } from '../types';
import { useToast } from '../App';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const complex = localStorage.getItem('gp_complex') || '그린아파트 2단지';
  const [aiRecs, setAiRecs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchRecs = async () => {
      const recs = await getAIPotRecommendation(complex);
      if (recs) setAiRecs(recs);
      setLoading(false);
    };
    fetchRecs();
  }, [complex]);

  const displayedPots = showAll ? [...MOCK_POTS, ...MOCK_POTS] : MOCK_POTS;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Dynamic Header Info */}
      <section className="flex items-center justify-between px-1">
        <div className="flex items-center space-x-2 text-slate-500">
          <MapPin size={14} className="text-emerald-500" />
          <span className="text-xs font-bold tracking-tight">{complex}</span>
          <ChevronRight size={12} />
        </div>
        <div className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center space-x-1 animate-pulse">
          <Zap size={10} fill="currentColor" />
          <span className="text-[10px] font-black uppercase">Peak Time</span>
        </div>
      </section>

      {/* AI Recommendation Section */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <Sparkles className="text-amber-500 w-5 h-5 fill-amber-500" />
            </div>
            <h2 className="font-black text-slate-800 tracking-tight">AI 최적 개설 추천</h2>
          </div>
          <span className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded-md">LIVE ANALYSIS</span>
        </div>

        <div className="flex space-x-4 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory">
          {loading ? (
            [1, 2].map(i => (
              <div key={i} className="min-w-[300px] h-44 bg-slate-200 animate-pulse rounded-[2.5rem]"></div>
            ))
          ) : (
            aiRecs.map((rec, idx) => (
              <div 
                key={idx} 
                className="min-w-[300px] bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 rounded-[2.5rem] p-6 text-white shadow-2xl shadow-emerald-200 relative overflow-hidden group cursor-pointer snap-center active:scale-95 transition-transform"
                onClick={() => {
                  showToast(`${rec.category} 개설 단계로 이동합니다.`);
                  navigate('/create', { state: { category: rec.category } });
                }}
              >
                <div className="absolute -right-8 -top-8 opacity-10 group-hover:scale-125 transition-transform duration-700 pointer-events-none">
                    {CATEGORY_ICONS[rec.category as Category] ? React.cloneElement(CATEGORY_ICONS[rec.category as Category] as React.ReactElement, { size: 120 }) : <TrendingUp size={120} />}
                </div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
                    {rec.category}
                  </span>
                  <div className="flex items-center space-x-1 bg-black/10 px-2 py-1 rounded-lg">
                    <TrendingUp size={14} />
                    <span className="text-[10px] font-black">{rec.successProbability}%</span>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-black mb-1 leading-tight tracking-tighter">오후 {rec.bestTime}<br />개설 최고 효율</h3>
                  <p className="text-white/80 text-xs font-medium line-clamp-2 mt-2 leading-relaxed">{rec.reason}</p>
                </div>

                <div className="mt-4 flex items-center justify-between relative z-10">
                    <span className="text-[10px] font-bold text-white/60">예상 절감: 1.2kg CO2</span>
                    <button className="bg-white text-emerald-600 px-5 py-2 rounded-2xl text-xs font-black shadow-lg shadow-black/5 hover:bg-emerald-50 transition-colors">지금 열기</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Carbon Summary Card */}
      <section 
        onClick={() => navigate('/dashboard')}
        className="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-colors group"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-100 group-hover:scale-110 transition-transform">
            <Leaf size={24} fill="currentColor" className="opacity-80" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">우리 단지 누적 절감</p>
            <p className="text-xl font-black text-slate-800">124.5 <span className="text-sm font-normal text-slate-400">kg CO₂</span></p>
          </div>
        </div>
        <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-100 flex items-center justify-center text-emerald-600">
                <ChevronRight size={18} />
            </div>
            <span className="text-[8px] font-black text-emerald-600 mt-1 uppercase tracking-tighter">Report</span>
        </div>
      </section>

      {/* Active Pots List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h2 className="font-black text-slate-800 tracking-tight">모집 중인 팟</h2>
            <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-black">{displayedPots.length}</span>
          </div>
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-[10px] font-black text-slate-400 hover:text-emerald-600 tracking-widest uppercase transition-colors"
          >
            {showAll ? 'Show Less' : 'View All'}
          </button>
        </div>
        <div className="space-y-4">
          {displayedPots.map((pot, idx) => (
            <div 
              key={`${pot.id}-${idx}`}
              onClick={() => navigate(`/pot/${pot.id}`)}
              className="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer group hover:shadow-xl hover:shadow-emerald-500/5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors border border-transparent group-hover:border-emerald-100">
                    {CATEGORY_ICONS[pot.category]}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-sm leading-tight tracking-tight">{pot.title}</h3>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{pot.creator} • {pot.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-black px-2.5 py-1.5 rounded-xl border ${
                    pot.successProbability > 90 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                  }`}>
                    {pot.successProbability}% 성공
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50/50 rounded-2xl p-3 flex flex-col items-center border border-slate-50">
                  <Users size={16} className="text-slate-400 mb-1" />
                  <span className="text-[10px] font-black text-slate-700 tracking-tighter uppercase mb-0.5">Participants</span>
                  <span className="text-sm font-black text-slate-900">{pot.currentParticipants}/{pot.targetParticipants}</span>
                </div>
                <div className="bg-slate-50/50 rounded-2xl p-3 flex flex-col items-center border border-slate-50">
                  <Clock size={16} className="text-slate-400 mb-1" />
                  <span className="text-[10px] font-black text-slate-700 tracking-tighter uppercase mb-0.5">Deadline</span>
                  <span className="text-sm font-black text-slate-900">{pot.deadline}</span>
                </div>
                <div className="bg-slate-50/50 rounded-2xl p-3 flex flex-col items-center border border-slate-50">
                  <TrendingUp size={16} className="text-emerald-400 mb-1" />
                  <span className="text-[10px] font-black text-emerald-600 tracking-tighter uppercase mb-0.5">Confirmed</span>
                  <span className="text-sm font-black text-slate-900">{pot.predictedTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
