
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Drumstick, Users, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Category } from '../types';
import { CATEGORY_ICONS } from '../constants';

const CreatePot: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: (location.state as any)?.category || Category.CHICKEN,
    targetParticipants: 3,
    deadline: '19:30',
    minOrderAmount: 20000,
  });

  const [probability, setProbability] = useState(85);

  // Simulate AI calculating probability as user changes inputs
  useEffect(() => {
    let base = 70;
    if (formData.targetParticipants <= 2) base += 20;
    if (formData.deadline.includes('18') || formData.deadline.includes('19')) base += 10;
    setProbability(Math.min(99, base));
  }, [formData]);

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => step > 1 ? setStep(prev => prev - 1) : navigate(-1);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-4">
        <button onClick={handleBack} className="p-2 bg-white rounded-full shadow-sm text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">새로운 팟 개설</h2>
      </div>

      {/* Progress */}
      <div className="flex space-x-2">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3">카테고리 선택</label>
            <div className="grid grid-cols-3 gap-3">
              {Object.values(Category).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFormData({...formData, category: cat})}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                    formData.category === cat 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                      : 'border-slate-100 bg-white text-slate-400'
                  }`}
                >
                  {CATEGORY_ICONS[cat]}
                  <span className="text-[10px] mt-2 font-bold">{cat}</span>
                </button>
              ))}
            </div>
          </div>
          <button onClick={handleNext} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200">다음으로</button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">목표 인원</label>
              <div className="flex space-x-3">
                {[2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    onClick={() => setFormData({...formData, targetParticipants: num})}
                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${
                      formData.targetParticipants === num 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                        : 'border-slate-100 bg-white text-slate-400'
                    }`}
                  >
                    {num}명
                  </button>
                ))}
              </div>
            </div>
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">마감 시간 설정</label>
                <input 
                    type="time" 
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    className="w-full p-4 bg-white border-2 border-slate-100 rounded-2xl font-bold text-slate-700 focus:border-emerald-500 outline-none"
                />
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span className="text-xs font-medium">AI 성공 확률 예측</span>
                </div>
                <span className="text-2xl font-bold text-emerald-400">{probability}%</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
                해당 시간대의 단지 내 주문 기록을 분석한 결과입니다. 현재 거점 배송 슬롯이 {Math.floor(Math.random()*5)+1}개 비어있어 빠른 배송이 가능합니다.
            </p>
          </div>

          <button onClick={handleNext} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200">최종 확인</button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 space-y-4">
            <h3 className="font-bold text-lg text-slate-800 border-b pb-4">개설 정보 확인</h3>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 text-sm">카테고리</span>
              <span className="text-slate-800 font-bold">{formData.category}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 text-sm">목표 인원</span>
              <span className="text-slate-800 font-bold">{formData.targetParticipants}명</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 text-sm">마감 시간</span>
              <span className="text-slate-800 font-bold">{formData.deadline}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 text-sm">탄소 절감 예상</span>
              <span className="text-emerald-600 font-bold">약 1.2kg CO₂</span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-amber-50 rounded-2xl text-amber-800 text-xs">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>개설 후 30분 동안 참여자가 없을 경우 자동으로 개설이 취소될 수 있습니다.</p>
          </div>

          <button 
            onClick={() => navigate('/')} 
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200"
          >
            팟 개설하기
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatePot;
