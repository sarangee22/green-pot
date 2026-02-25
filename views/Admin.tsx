
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Settings, Users, Building2, Loader2, CheckCircle2 } from 'lucide-react';
import { useToast } from '../App';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [downloading, setDownloading] = useState(false);

  const handleToolAction = (title: string) => {
    showToast(`"${title}" 기능이 활성화되었습니다.`);
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
        setDownloading(false);
        showToast("리포트 다운로드가 완료되었습니다.", "success");
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">관리자 대시보드</h2>
      </div>

      <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shadow-blue-50">
                  <Building2 size={24} />
              </div>
              <div>
                  <h3 className="font-black text-slate-800 tracking-tight">초록마을 2단지 관리소</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">운영 레벨 2 • 인증 완료</p>
              </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-400 uppercase font-black mb-1">참여 세대</p>
                  <p className="text-xl font-black text-slate-800 tracking-tighter">428 <span className="text-[10px] text-emerald-500 ml-1">+12%</span></p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] text-slate-400 uppercase font-black mb-1">누적 절감액</p>
                  <p className="text-xl font-black text-slate-800 tracking-tighter">₩4.2M</p>
              </div>
          </div>
      </section>

      <section className="space-y-3">
          <h4 className="text-xs font-black text-slate-400 px-2 uppercase tracking-widest">관리 도구</h4>
          <div className="grid grid-cols-1 gap-3">
              {[
                { title: '월간 탄소 리포트 발행', desc: '단지 전체 성과를 문서로 생성합니다.', icon: <FileText size={20}/>, action: '발행' },
                { title: '공지사항 작성', desc: '단지 사용자들에게 전체 푸시를 보냅니다.', icon: <Users size={20}/>, action: '작성' },
                { title: '데이터 동기화 설정', desc: '외부 배송사 API 연동을 관리합니다.', icon: <Settings size={20}/>, action: '관리' },
              ].map((item, idx) => (
                <div 
                    key={idx} 
                    onClick={() => handleToolAction(item.title)}
                    className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5 transition-all"
                >
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-emerald-500 group-hover:bg-emerald-50 transition-colors">
                            {item.icon}
                        </div>
                        <div>
                            <p className="text-sm font-black text-slate-800 tracking-tight">{item.title}</p>
                            <p className="text-[10px] text-slate-400 font-medium">{item.desc}</p>
                        </div>
                    </div>
                    <button className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full active:scale-95 transition-transform">{item.action}</button>
                </div>
              ))}
          </div>
      </section>

      <section className="bg-emerald-600 rounded-2xl p-5 flex items-center justify-between shadow-xl shadow-emerald-200">
          <div className="flex items-center space-x-3">
              <Download className="text-emerald-200" size={20} />
              <span className="text-sm font-black text-white tracking-tight">지자체 보조금 증빙 리포트</span>
          </div>
          <button 
            onClick={handleDownload}
            disabled={downloading}
            className="p-2 bg-white/20 backdrop-blur-md text-white rounded-xl hover:bg-white/30 transition-all active:scale-90"
          >
            {downloading ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
          </button>
      </section>
    </div>
  );
};

export default Admin;
