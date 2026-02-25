
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Lock, Eye, Trash2, Globe, Shield } from 'lucide-react';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notif, setNotif] = useState(true);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">설정</h2>
      </div>

      <section className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">기본 설정</h3>
        <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-slate-50">
            <div className="flex items-center space-x-4">
              <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm shadow-emerald-50"><Bell size={20} /></div>
              <div>
                <p className="font-black text-slate-800 text-sm">푸시 알림</p>
                <p className="text-[10px] text-slate-400 font-bold">실시간 팟 개설 및 배송 정보</p>
              </div>
            </div>
            <button 
              onClick={() => setNotif(!notif)}
              className={`w-13 h-7 rounded-full transition-all duration-300 relative p-1 ${notif ? 'bg-emerald-500' : 'bg-slate-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 transform ${notif ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
          <button className="w-full flex items-center space-x-4 p-6 border-b border-slate-50 hover:bg-slate-50 transition-colors">
            <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Globe size={20} /></div>
            <div className="text-left">
                <span className="font-black text-slate-800 text-sm">언어 설정</span>
                <p className="text-[10px] text-slate-400 font-bold">Language: Korean (Default)</p>
            </div>
          </button>
          <button className="w-full flex items-center space-x-4 p-6 hover:bg-slate-50 transition-colors">
            <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center"><Lock size={20} /></div>
            <div className="text-left">
                <span className="font-black text-slate-800 text-sm">보안 및 비밀번호</span>
                <p className="text-[10px] text-slate-400 font-bold">마지막 변경: 3개월 전</p>
            </div>
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">데이터 및 보안</h3>
        <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
          <button className="w-full flex items-center space-x-4 p-6 border-b border-slate-50 hover:bg-slate-50 transition-colors">
            <div className="w-11 h-11 bg-slate-50 text-slate-500 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 transition-all"><Eye size={20} /></div>
            <span className="font-black text-slate-800 text-sm">개인정보 처리방침</span>
          </button>
          <button className="w-full flex items-center space-x-4 p-6 border-b border-slate-50 hover:bg-slate-50 transition-colors">
            <div className="w-11 h-11 bg-slate-50 text-slate-500 rounded-2xl flex items-center justify-center"><Shield size={20} /></div>
            <span className="font-black text-slate-800 text-sm">서비스 이용약관</span>
          </button>
          <button className="w-full flex items-center space-x-4 p-6 hover:bg-red-50 group transition-colors">
            <div className="w-11 h-11 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center group-hover:bg-red-100 transition-colors"><Trash2 size={20} /></div>
            <span className="font-black text-red-500 text-sm">계정 탈퇴</span>
          </button>
        </div>
      </section>

      <div className="p-10 text-center space-y-2">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Build Info</p>
        <p className="text-[10px] text-slate-300 font-bold tracking-tight">iPhone 15 Pro • v1.2.4 (Beta)</p>
        <div className="w-8 h-1 bg-slate-100 mx-auto rounded-full mt-4"></div>
      </div>
    </div>
  );
};

export default Settings;
