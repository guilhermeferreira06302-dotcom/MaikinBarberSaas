
import { Service, Plan } from './types';

export const SERVICES: Service[] = [
  {
    id: 's6',
    name: 'Corte disfarçado',
    description: 'Técnica de degradê suave (Fade) com transição perfeita.',
    price: 40,
    duration: 30,
    icon: 'content_cut'
  },
  {
    id: 's7',
    name: 'Corte e barba',
    description: 'O combo clássico: cabelo e barba com acabamento premium.',
    price: 60,
    duration: 60,
    icon: 'auto_awesome'
  },
  {
    id: 's8',
    name: 'Corte e Camuflagem',
    description: 'Corte de cabelo acompanhado de camuflagem de fios brancos.',
    price: 70,
    duration: 60,
    icon: 'auto_awesome'
  },
  {
    id: 's9',
    name: 'Corte e Cavanhaque',
    description: 'Corte de precisão com alinhamento de cavanhaque.',
    price: 60,
    duration: 15,
    icon: 'auto_awesome'
  },
  {
    id: 's10',
    name: 'Corte e pigmentação',
    description: 'Corte com realce de contornos através de pigmentação artística.',
    price: 60,
    duration: 60,
    icon: 'palette'
  },
  {
    id: 's1',
    name: 'Acabamento - Pézinho',
    description: 'Ajuste fino dos contornos do cabelo e nuca para manter o visual limpo.',
    price: 15,
    duration: 15,
    icon: 'content_cut'
  },
  {
    id: 's2',
    name: 'Barba',
    description: 'Aparo completo da barba com navalha e produtos hidratantes.',
    price: 20,
    duration: 30,
    icon: 'face'
  },
  {
    id: 's3',
    name: 'Camuflagem',
    description: 'Cobertura discreta de fios brancos para um visual rejuvenescido.',
    price: 30,
    duration: 30,
    icon: 'brush'
  },
  {
    id: 's4',
    name: 'Cavanhaque',
    description: 'Design e alinhamento especializado para seu estilo de cavanhaque.',
    price: 20,
    duration: 15,
    icon: 'face'
  },
  {
    id: 's5',
    name: 'Corte 1 pente',
    description: 'Corte prático e uniforme utilizando apenas uma numeração de máquina.',
    price: 30,
    duration: 30,
    icon: 'content_cut'
  },
  {
    id: 's11',
    name: 'Corte e Platinado',
    description: 'Transformação radical com descoloração global e corte estilizado.',
    price: 120,
    duration: 180,
    icon: 'flare'
  },
  {
    id: 's12',
    name: 'Corte e Reflexo',
    description: 'Corte moderno com luzes ou reflexos para iluminar o visual.',
    price: 90,
    duration: 135,
    icon: 'flare'
  },
  {
    id: 's13',
    name: 'Corte Infantil',
    description: 'Corte especializado para os pequenos cavalheiros (até 12 anos).',
    price: 40,
    duration: 45,
    icon: 'child_care'
  },
  {
    id: 's14',
    name: 'Corte na Tesoura',
    description: 'Trabalho artesanal realizado inteiramente com tesoura.',
    price: 50,
    duration: 45,
    icon: 'content_cut'
  },
  {
    id: 's15',
    name: 'Pézinho e Barba',
    description: 'Ajuste de contornos do cabelo combinado com cuidado da barba.',
    price: 40,
    duration: 30,
    icon: 'auto_awesome'
  },
  {
    id: 's16',
    name: 'Platinado',
    description: 'Processo de descoloração global para atingir o loiro claríssimo.',
    price: 80,
    duration: 15,
    icon: 'flare'
  },
  {
    id: 's17',
    name: 'Reflexo',
    description: 'Aplicação de luzes e mechas para profundidade e estilo.',
    price: 50,
    duration: 75,
    icon: 'flare'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'p1',
    name: 'Clássico Semanal',
    price: 180,
    features: ['4 Cortes de cabelo por mês', 'Bebida de cortesia', 'Reserva prioritária']
  },
  {
    id: 'p2',
    name: 'VIP Cavalheiro',
    price: 350,
    features: ['Cabelo e Barba ilimitados', 'Bar de Whisky Premium', '15% de desconto em produtos', 'Acesso ao Lounge VIP'],
    isPopular: true
  },
  {
    id: 'p3',
    name: 'Elite Executiva',
    price: 500,
    features: ['Cuidados completos semanais', 'Serviço de Concierge', 'Kits de presente mensais', 'Eventos de Networking']
  }
];
