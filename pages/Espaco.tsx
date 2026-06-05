
import React from 'react';

interface EspacoProps {
  onBack: () => void;
}

const Espaco: React.FC<EspacoProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background-dark text-cream p-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10 pt-4">
        <button 
          onClick={onBack}
          className="size-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary active:scale-90 transition-all shadow-xl"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-3xl font-black font-display text-cream uppercase leading-none tracking-tight">Nosso Espaço</h1>
          <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mt-1">Conforto & Sofisticação</p>
        </div>
      </div>

      {/* Main Feature - Horizontal Photo and Description in Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="relative group">
          {/* Double Neon Effect around the image container */}
          <div className="relative p-[2px] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/5">
            <div className="absolute inset-[-1000%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_20%,#d8770c_50%,transparent_80%,#d8770c_100%)] opacity-30"></div>
            
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2.4rem] bg-[#0d0908]">
              <img 
                src="https://i.postimg.cc/wv4dZb96/espaco-bolao-barber.png" 
                alt="Interior da Barbearia" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-primary/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                  Ambiente Climatizado
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Text */}
        <div className="space-y-6 px-2">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="material-symbols-outlined text-primary text-xl">chair</span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>
          
          <p className="text-cream/70 text-base leading-relaxed text-center md:text-left font-medium italic">
            "Projetamos cada detalhe para que sua experiência vá além do corte. Um refúgio de estilo com poltronas clássicas, som ambiente e o melhor café de Marechal Hermes."
          </p>
          
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">coffee</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-cream/40">Café & Bar</span>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col items-center text-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">wifi</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-cream/40">Wi-Fi High-Speed</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pb-10 text-center opacity-20">
        <p className="text-[10px] font-black uppercase tracking-[0.4em]">Maikin Barber Experience</p>
      </footer>
    </div>
  );
};

export default Espaco;
