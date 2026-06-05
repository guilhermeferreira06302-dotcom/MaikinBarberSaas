
import React from 'react';
import { Plan } from '../types';

interface PlanCardProps {
  plan: Plan;
  onClick?: () => void;
  largeButton?: boolean;
  compact?: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onClick, largeButton = false, compact = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative ${compact ? 'w-full max-w-[260px] min-h-[400px]' : 'w-[72vw] max-w-[300px] min-h-[480px]'} flex-shrink-0 snap-center transition-all duration-500 cursor-pointer active:scale-95 group ${
        plan.isPopular ? 'p-[2px] overflow-hidden rounded-[2.2rem]' : ''
      }`}
    >
      {/* Neon Border Animation with 2 Flash Points for VIP Plan */}
      {plan.isPopular && (
        <div className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_15%,transparent_35%,#d8770c_50%,transparent_65%,transparent_85%,#d8770c_100%)] opacity-100"></div>
      )}

      <div className={`relative w-full h-full flex flex-col ${compact ? 'p-5 rounded-[2.1rem]' : 'p-8 rounded-[2.5rem]'} border transition-all duration-500 ${
        plan.isPopular 
          ? 'bg-[#1a1c1a] border-primary/20 shadow-2xl shadow-primary/10' 
          : 'bg-background-dark/50 border-white/10'
      }`}>
        {plan.isPopular && (
          <div className={`absolute top-0 right-0 bg-primary ${compact ? 'px-3 py-1 text-[8px]' : 'px-5 py-2 text-[10px]'} font-black uppercase tracking-[0.15em] rounded-bl-2xl text-white shadow-xl z-20`}>
            Popular
          </div>
        )}
        
        <div className="flex-1 flex flex-col z-10">
          <div className={`${compact ? 'mb-4' : 'mb-8'}`}>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl'} font-bold mb-1 text-cream font-display uppercase leading-tight tracking-tight`}>{plan.name}</h3>
            <div className={`h-1 w-8 rounded-full ${plan.isPopular ? 'bg-primary' : 'bg-primary/40'}`}></div>
          </div>

          <div className={`${compact ? 'mb-6' : 'mb-10'}`}>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-primary font-black ${compact ? 'text-2xl' : 'text-4xl'}`}>R$ {plan.price}</span>
              <span className="text-[9px] text-cream/30 font-bold uppercase tracking-[0.2em]">/mês</span>
            </div>
          </div>

          <ul className={`space-y-3 ${compact ? 'text-xs' : 'text-[15px]'} text-cream/70 ${compact ? 'mb-6' : 'mb-10'} flex-1`}>
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className={`material-symbols-outlined ${compact ? 'text-[16px]' : 'text-[20px]'} font-bold mt-0.5 text-primary`}>check_circle</span>
                <span className="leading-tight">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={`w-full ${largeButton ? 'py-5 text-[12px]' : compact ? 'py-3 text-[10px]' : 'py-4.5 text-[12px]'} rounded-xl font-black transition-all active:scale-[0.98] uppercase tracking-[0.2em] mt-auto shadow-md z-10 ${
            plan.isPopular ? 'bg-primary text-white shadow-primary/30' : 'border border-cream/20 text-cream hover:bg-white/5'
          }`}
        >
          Selecionar
        </button>
      </div>
    </div>
  );
};

export default PlanCard;
