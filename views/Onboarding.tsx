
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ChevronRight, Zap, Globe } from 'lucide-react';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const steps = [
    {
      title: "함께해서 더 가벼운 배달",
      desc: "단지 이웃과 함께 주문하여 배달비를 아끼고 탄소 배출을 줄여보세요.",
      icon: <Zap className="w-12 h-12 text-amber-500" />,
      color: "from-emerald-500 to-teal-600"
    },
    {
        title: "AI 최적 개설 추천",
        desc: "빅데이터 기반으로 주문 성공 확률이 높은 시간과 메뉴를 AI가 추천해 드립니다.",
        icon: <Globe className="w-12 h-12 text-blue-400" />,
        color: "from-blue-500 to-indigo-600"
    },
    {
      title: "데이터로 증명하는 지구 사랑",
      desc: "우리 단지가 얼마나 지구를 지켰는지 실시간 탄소 대시보드로 확인하세요.",
      icon: <Leaf className="w-12 h-12 text-emerald-400" />,
      color: "from-emerald-600 to-green-700"
    }
  ];

  const currentStepData = steps[step-1];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className={`fixed inset-0 bg-gradient-to-br ${currentStepData.color} text-white flex flex-col items-center justify-center px-8 text-center transition-all duration-500 ease-in-out`}>
      <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mb-10 backdrop-blur-xl border border-white/20 shadow-2xl">
        {currentStepData.icon}
      </div>
      <h2 className="text-3xl font-extrabold mb-4 leading-tight">{currentStepData.title}</h2>
      <p className="text-white/80 text-lg leading-relaxed mb-12">{currentStepData.desc}</p>
      
      <div className="flex space-x-2 mb-12">
        {steps.map((_, i) => (
          <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i+1 === step ? 'w-10 bg-white' : 'w-2 bg-white/30'}`}></div>
        ))}
      </div>

      <button 
        onClick={handleNext}
        className="w-full max-w-xs bg-white text-emerald-700 py-4 rounded-2xl font-bold shadow-2xl flex items-center justify-center space-x-2 active:scale-95 transition-transform"
      >
        <span>{step === 3 ? '그린팟 시작하기' : '다음'}</span>
        <ChevronRight size={20} />
      </button>

      {step === 1 && (
          <button onClick={() => navigate('/login')} className="mt-6 text-sm text-white/60 font-medium hover:text-white transition-colors">이미 계정이 있나요? 로그인</button>
      )}
    </div>
  );
};

export default Onboarding;
