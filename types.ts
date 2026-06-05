
export enum AppTab {
  HOME = 'home',
  SERVICES = 'services',
  SCHEDULE = 'schedule',
  PAYMENTS = 'payments',
  MAIKIN_BIO = 'maikin_bio',
  ESPACO = 'espaco'
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  icon: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
