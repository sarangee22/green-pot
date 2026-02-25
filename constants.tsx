
import React from 'react';
import { 
  Pizza, 
  Coffee, 
  ShoppingBag, 
  UtensilsCrossed, 
  Soup, 
  Drumstick 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  [Category.CHICKEN]: <Drumstick className="w-5 h-5" />,
  [Category.PIZZA]: <Pizza className="w-5 h-5" />,
  [Category.KOREAN]: <Soup className="w-5 h-5" />,
  [Category.CHINESE]: <UtensilsCrossed className="w-5 h-5" />,
  [Category.CAFE]: <Coffee className="w-5 h-5" />,
  [Category.GROCERY]: <ShoppingBag className="w-5 h-5" />,
};

export const MOCK_POTS = [
  {
    id: '1',
    category: Category.CHICKEN,
    title: 'BBQ 양념치킨 반반 대기중',
    currentParticipants: 2,
    targetParticipants: 4,
    deadline: '20:30',
    successProbability: 85,
    creator: '열혈라이더',
    minOrderAmount: 40000,
    currentAmount: 22000,
    deliverySlotAvailable: true,
    predictedTime: '20:15'
  },
  {
    id: '2',
    category: Category.CAFE,
    title: '스타벅스 커피 배달 같이시켜요',
    currentParticipants: 1,
    targetParticipants: 3,
    deadline: '14:00',
    successProbability: 92,
    creator: '카페러버',
    minOrderAmount: 15000,
    currentAmount: 8500,
    deliverySlotAvailable: true,
    predictedTime: '13:50'
  }
];

export const MOCK_RECOMMENDATIONS = [
  { category: Category.KOREAN, prob: 95, time: '18:30', reason: '퇴근 시간대 한식 수요 급증 예상' },
  { category: Category.CHINESE, prob: 88, time: '12:00', reason: '점심 피크 타임 단지 내 슬롯 3개 확보' }
];
