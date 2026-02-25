
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Package, Zap, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'delivery',
    title: '배달이 시작되었습니다!',
    desc: '신청하신 "BBQ 양념치킨" 배달이 시작되었습니다. 20분 내 도착 예정입니다.',
    time: '방금 전',
    icon: <Package className="text-blue-500" />,
    bg: 'bg-blue-50',
    unread: true
  },
  {
    id: 2,
    type: 'pot',
    title: '근처에 새로운 팟이 열렸어요',
    desc: '104동 근처에서 "스타벅스 커피" 팟이 생성되었습니다. 지금 참여해보세요!',
    time: '15분 전',
    icon: <Sparkles className="text-amber-500" />,
    bg: 'bg-amber-50',
    unread: true
  },
  {
    id: 3,
    type: 'carbon',
    title: '새로운 뱃지 획득!',
    desc: '탄소 절감 10kg 달성! "지구 수호자" 뱃지를 획득하셨습니다.',
    time: '2시간 전',
    icon: <Zap className="text-emerald-500" />,
    bg: 'bg-emerald-50',
    unread: false
  },
  {
    id: 4,
    type: 'system',
    title: '단지 데이터 업데이트 완료',
    desc: '우리 단지의 탄소 절감 데이터가 최신 배송 로그와 동기화되었습니다.',
    time: '어제',
    icon: <CheckCircle2 className="text-slate-500" />,
    bg: 'bg-slate-50',
    unread: false
  }
];

const Notifications: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 hover:text-emerald-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">알림 센터</h2>
        </div>
        <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full">모두 읽음</button>
      </div>

      <div className="space-y-3">
        {NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id} 
            className={`group relative bg-white p-5 rounded-[2rem] border transition-all cursor-pointer hover:shadow-lg hover:shadow-emerald-500/5 flex items-start space-x-4 ${
              notif.unread ? 'border-emerald-100 shadow-sm' : 'border-slate-100 opacity-80'
            }`}
          >
            <div className={`w-12 h-12 ${notif.bg} rounded-2xl flex items-center justify-center shrink-0 shadow-sm`}>
              {notif.icon}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h3 className={`text-sm font-black tracking-tight truncate ${notif.unread ? 'text-slate-900' : 'text-slate-600'}`}>
                  {notif.title}
                </h3>
                <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap ml-2">{notif.time}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-2">
                {notif.desc}
              </p>
            </div>

            {notif.unread && (
              <div className="absolute top-6 right-2 w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
            )}
            
            <div className="flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={16} className="text-slate-300" />
            </div>
          </div>
        ))}
      </div>

      {NOTIFICATIONS.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
            <Bell size={32} />
          </div>
          <div className="space-y-1">
            <p className="font-black text-slate-800">새로운 알림이 없어요</p>
            <p className="text-xs text-slate-400 font-medium">우리 단지의 새로운 소식이 생기면<br />여기에 가장 먼저 알려드릴게요.</p>
          </div>
        </div>
      )}

      <div className="pt-4 px-4">
          <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-widest">Notification History is kept for 30 days</p>
      </div>
    </div>
  );
};

export default Notifications;
