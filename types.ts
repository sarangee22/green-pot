
export enum Category {
  CHICKEN = 'Chicken',
  PIZZA = 'Pizza',
  KOREAN = 'Korean',
  CHINESE = 'Chinese',
  CAFE = 'Cafe',
  GROCERY = 'Grocery'
}

export interface User {
  id: string;
  name: string;
  apartment: string;
  carbonSaved: number;
  level: number;
}

export interface Pot {
  id: string;
  category: Category;
  title: string;
  currentParticipants: number;
  targetParticipants: number;
  deadline: string;
  successProbability: number;
  creator: string;
  minOrderAmount: number;
  currentAmount: number;
  deliverySlotAvailable: boolean;
  predictedTime: string;
}

export interface CarbonStats {
  personal: {
    co2Saved: number;
    tripsAvoided: number;
    distanceSaved: number;
  };
  community: {
    totalCo2: number;
    activePots: number;
    trustLevel: 1 | 2;
    ranking: number;
  };
}
