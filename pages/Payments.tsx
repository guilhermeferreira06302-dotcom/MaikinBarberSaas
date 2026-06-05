
import React from 'react';

interface PaymentsProps {
  onBack: () => void;
}

const Payments: React.FC<PaymentsProps> = ({ onBack }) => {
  const paymentMethods = [
    {
      id: 'pix',
      name: 'Pix',
      description: 'Pagamento instantâneo. Ganhe 5% de desconto em qualquer serviço.',
      icon: 'qr_code_2',
      accent: 'text-emerald-400'
    },
    {
      id: 'credito',
      name: 'Cartão de Crédito',
      description: 'Aceitamos Visa, MasterCard, Elo e Amex. Parcelamos em até 3x sem juros.',
      icon: 'credit_card',
      accent: 'text-primary'
    },
    {
      id: 'debito',
      name: 'Cartão de Débito',
      description: 'Pagamento rápido com aproximação ou chip para sua segurança.',
      icon: 'contactless',
      accent: 'text-blue-400'
    },
    {
      id: 'dinheiro',
      name: 'Dinheiro',
      description: 'O clássico. Pagamento em espécie com 5% de desconto garantido.',
      icon: 'payments',
      accent: 'text-primary'
    }
  ];

  return (
    <div className="p-0 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-screen bg-white">
      <div className="p-4">
        <div className="flex items-center gap-4 mb-8 pt-4">
          <button 
            onClick={onBack}
            className="size-10 rounded-full bg-background-dark/5 flex items-center justify-center text-primary active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold font-display text-background-dark uppercase leading-none">Pagamentos</h1>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mt-1">Métodos Aceitos</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paymentMethods.map((method) => (
            <div 
              key={method.id}
              className="bg-background-dark border-transparent p-6 rounded-[2rem] flex flex-col gap-3 relative overflow-hidden group shadow-[0_15px_40px_rgba(26,17,14,0.3)] active:scale-[0.98] transition-all cursor-pointer"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className={`material-symbols-outlined text-8xl ${method.accent}`}>{method.icon}</span>
              </div>

              <div className="flex items-center gap-4 relative z-10">
                <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/40 transition-colors">
                  <span className={`material-symbols-outlined text-3xl ${method.accent}`}>{method.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-cream uppercase tracking-tight">{method.name}</h3>
              </div>
              
              <p className="text-sm text-cream/50 leading-relaxed relative z-10 font-medium">
                {method.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-[2.5rem] bg-background-dark/5 border border-background-dark/10 flex flex-col items-center text-center gap-3 mb-10">
          <span className="material-symbols-outlined text-primary text-4xl">verified_user</span>
          <h4 className="font-bold text-background-dark uppercase tracking-widest text-xs">Pagamento 100% Seguro</h4>
          <p className="text-[11px] text-background-dark/40 px-4">Utilizamos os melhores sistemas de pagamento do mercado para garantir a sua tranquilidade e segurança em cada transação.</p>
        </div>
      </div>
    </div>
  );
};

export default Payments;
