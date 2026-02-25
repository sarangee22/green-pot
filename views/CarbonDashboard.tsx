
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area
} from 'recharts';
import { Info, ShieldCheck, Trophy, Wind, TreeDeciduous, MapPin } from 'lucide-react';
import { getCarbonInsight } from '../services/geminiService';

const DATA = [
  { name: '1월', co2: 45, community: 120 },
  { name: '2월', co2: 52, community: 145 },
  { name: '3월', co2: 61, community: 180 },
  { name: '4월', co2: 48, community: 160 },
  { name: '5월', co2: 70, community: 210 },
  { name: '6월', co2: 85, community: 245 },
];

const CarbonDashboard: React.FC = () => {
  const [insight, setInsight] = useState("데이터 분석 중...");
  
  useEffect(() => {
    const fetchInsight = async () => {
      const res = await getCarbonInsight({ co2Saved: 85 }, { totalCo2: 245 });
      setInsight(res);
    };
    fetchInsight();
  }, []);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-600 rounded-2xl p-4 text-white shadow-lg">
          <Wind size={20} className="mb-2 opacity-80" />
          <p className="text-[10px] opacity-80 uppercase font-bold tracking-wider">나의 탄소 절감량</p>
          <p className="text-2xl font-bold">85.4 <span className="text-sm font-normal">kg</span></p>
          <div className="mt-2 h-1 bg-white/20 rounded-full">
            <div className="h-full bg-white rounded-full w-[70%]"></div>
          </div>
          <p className="text-[10px] mt-1">상위 5% 지구 수호자</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <TreeDeciduous size={20} className="mb-2 text-emerald-500" />
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">단지 전체 기여</p>
          <p className="text-2xl font-bold text-slate-800">1,245 <span className="text-sm font-normal text-slate-400">kg</span></p>
          <p className="text-[10px] text-emerald-600 mt-1 font-bold">나무 188그루 효과</p>
        </div>
      </div>

      {/* AI Insight */}
      <section className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white">
            <Info size={12} />
          </div>
          <h3 className="text-sm font-bold text-emerald-800">AI 에코 브리핑</h3>
        </div>
        <p className="text-sm text-emerald-700 leading-relaxed italic">
          "{insight}"
        </p>
      </section>

      {/* Trust Level Card */}
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">데이터 신뢰 레벨</h3>
          <div className="flex items-center space-x-1 bg-emerald-100 px-2 py-1 rounded-full">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span className="text-[10px] font-bold text-emerald-600">Level 2 (Verified)</span>
          </div>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed mb-4">
          현재 단지는 실제 배송 로그 데이터와 연동되어 매우 높은 수준의 탄소 절감 계산 정확도를 보유하고 있습니다.
        </p>
        <div className="flex items-center space-x-4">
            <div className="flex-1 text-center">
                <p className="text-[10px] text-slate-400">배송 로그 일치율</p>
                <p className="font-bold text-slate-800">98%</p>
            </div>
            <div className="w-px h-8 bg-slate-100"></div>
            <div className="flex-1 text-center">
                <p className="text-[10px] text-slate-400">최근 업데이트</p>
                <p className="font-bold text-slate-800">5분 전</p>
            </div>
        </div>
      </section>

      {/* Stats Chart */}
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-800 mb-4">월간 절감 추이</h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DATA}>
              <defs>
                <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="co2" stroke="#10b981" fillOpacity={1} fill="url(#colorCo2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Rankings */}
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">단지 랭킹</h3>
          <button className="text-[10px] text-emerald-600 font-bold">월간 리포트</button>
        </div>
        <div className="space-y-4">
          {[
            { rank: 1, name: '초록마을 2단지', val: '2,400kg', trend: 'up' },
            { rank: 2, name: '우리 단지 (현재)', val: '1,245kg', trend: 'up', active: true },
            { rank: 3, name: '블루시티 1단지', val: '980kg', trend: 'down' },
          ].map((item) => (
            <div key={item.rank} className={`flex items-center justify-between p-2 rounded-xl ${item.active ? 'bg-emerald-50 border border-emerald-100' : ''}`}>
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  item.rank === 1 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {item.rank}
                </div>
                <span className={`text-sm font-medium ${item.active ? 'text-emerald-900 font-bold' : 'text-slate-700'}`}>{item.name}</span>
              </div>
              <span className="text-xs font-bold text-slate-600">{item.val}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CarbonDashboard;
