
import React, { useRef } from 'react';
import { AppTab } from '../types';

interface HomeProps {
  onBookNow: () => void;
  onNavigateTo: (tab: AppTab) => void;
}

const Home: React.FC<HomeProps> = ({ onBookNow, onNavigateTo }) => {
  const locationSectionRef = useRef<HTMLDivElement>(null);

  const scrollToLocation = () => {
    locationSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  const highlights = [
    { label: "Espaço", icon: "chair", tab: AppTab.ESPACO },
    { label: "Maycon Silva", icon: "person", tab: AppTab.MAIKIN_BIO },
    { label: "Pagamentos", icon: "payments", tab: AppTab.PAYMENTS }
  ];

  const galleryItems = [
    {
      title: "Taper Fade Elite",
      image: "https://i.postimg.cc/W3N5gNLm/taper-mk.png",
      tag: "Mais pedido"
    },
    {
      title: "Barba Esculpida",
      image: "https://i.postimg.cc/qM3xthhY/barba-mk.png",
      tag: "Premium"
    },
    {
      title: "Disfarçado Americano",
      image: "https://i.postimg.cc/nLCPPVS0/americano-mk.png",
      tag: "Tendência"
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Section - Altura reduzida para 400px (desktop 580px) */}
      <section className="relative w-full h-[400px] md:h-[580px] flex flex-col justify-end overflow-hidden bg-background-dark rounded-[2.5rem]">
        <div 
          className="absolute inset-0 bg-cover bg-center md:bg-[center_35%]"
          style={{
            backgroundImage: `url("https://i.postimg.cc/Y263Xw9v/Gemini-Generated-Image-f4arkjf4arkjf4ar.png")`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/30 to-transparent" />
        
        {/* Padding inferior reduzido para 16 */}
        <div className="relative z-10 p-8 pb-16 md:pb-20 max-w-4xl w-full">
          <div className="flex flex-col gap-1">
            <span className="text-primary text-[11px] font-black tracking-[0.4em] uppercase">Desde 2022</span>
            <h1 className="text-white tracking-tighter text-6xl md:text-7xl font-black leading-[0.9] font-display uppercase">
              Estilo de <br className="md:hidden" /> <span className="text-primary">Elite</span>
            </h1>
            <p className="text-cream/60 text-sm mt-2 max-w-[280px] md:max-w-md leading-relaxed font-medium">
              Cortes de precisão em Marechal Hermes.
            </p>
          </div>
        </div>
      </section>

      {/* Booking & Location CTAs - Margem negativa ajustada */}
      <section className="flex flex-col md:flex-row px-6 -mt-12 md:-mt-16 relative z-20 gap-3 md:gap-6 max-w-4xl mx-auto w-full">
        <button 
          onClick={onBookNow}
          className="flex-1 flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl h-14 px-5 bg-primary text-white text-base font-black leading-normal tracking-[0.1em] shadow-2xl shadow-primary/40 active:scale-[0.98] transition-all hover:brightness-110 uppercase"
        >
          <span className="material-symbols-outlined mr-3 text-2xl font-variation-fill">calendar_month</span>
          <span className="truncate">Agendar Horário</span>
        </button>

        <button 
          onClick={scrollToLocation}
          className="flex-1 relative w-full flex items-center justify-center rounded-2xl h-14 px-5 bg-white text-primary text-base font-black leading-normal tracking-[0.1em] uppercase shadow-xl active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined mr-3 text-2xl font-variation-fill">location_on</span>
          <span className="truncate">Localização</span>
        </button>
      </section>

      {/* Highlights Section - Spaced evenly for exactly 3 items */}
      <section className="flex justify-around items-start px-4 pb-2 w-full max-w-4xl mx-auto">
        {highlights.map((item, i) => (
          <div 
            key={i} 
            onClick={() => item.tab && onNavigateTo(item.tab)}
            className="flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform"
          >
            <div className="size-[64px] rounded-full p-[2px] bg-gradient-to-tr from-primary via-primary/50 to-primary/20 shadow-lg shadow-primary/5">
              <div className="size-full rounded-full bg-background-dark border-2 border-background-dark flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-primary text-[28px] group-hover:scale-110 transition-transform">{item.icon}</span>
              </div>
            </div>
            <span className="text-[10px] font-black text-cream/50 uppercase tracking-[0.12em] group-hover:text-primary transition-colors text-center max-w-[80px] leading-tight">{item.label}</span>
          </div>
        ))}
      </section>

      {/* GALERIA DE CORTES - Espaçamento interno reduzido */}
      <section className="px-4 space-y-4">
        <div className="flex flex-col gap-0 px-2">
          <span className="text-primary text-[10px] font-black tracking-[0.4em] uppercase">Inspiração</span>
          <h2 className="text-white text-2xl font-bold font-display uppercase tracking-tight">Galeria de Cortes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <div key={i} className="group relative w-full h-[360px] overflow-hidden rounded-[2rem] bg-[#1a1c1a] border border-white/5 transition-all duration-500 hover:border-primary/30 shadow-lg">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute top-5 right-5">
                <span className="bg-primary/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-xl">
                  {item.tag}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-black text-white uppercase tracking-tight leading-none mb-2">{item.title}</h3>
                  <div className="h-1 w-10 bg-primary rounded-full" />
                </div>
                <button onClick={onBookNow} className="size-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined font-variation-fill text-xl">add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grid container para "Nossa Casa" e "Localização" no Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 mb-6">
        {/* About Section - Padding reduzido */}
        <section className="px-0">
          <div className="bg-[#1a1c1a] p-6 rounded-[2rem] border border-white/5 relative overflow-hidden h-full flex flex-col justify-center min-h-[220px]">
            <div className="absolute top-0 right-0 p-6 opacity-5">
              <span className="material-symbols-outlined text-[100px] text-primary">content_cut</span>
            </div>
            <div className="relative z-10">
              <h2 className="text-primary text-[20px] font-bold leading-tight tracking-[0.05em] mb-3 font-display uppercase">NOSSA CASA</h2>
              <p className="text-cream/60 text-sm font-medium leading-relaxed">
                Nossos mestres barbeiros entregam o mais alto padrão em um ambiente projetado para sua sofisticação e conforto absoluto.
              </p>
            </div>
          </div>
        </section>

        {/* Location Section - Padding e margem final reduzidos */}
        <section className="px-0" ref={locationSectionRef}>
          <div 
            className="relative p-[2px] overflow-hidden rounded-[2.1rem] transition-transform duration-300 active:scale-[0.98] cursor-pointer group shadow-2xl h-full"
            onClick={() => window.open('https://maps.app.goo.gl/L5yK2xzy7VhiZrqW6', '_blank')}
          >
            <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#ffffff_0%,transparent_15%,#ffffff_50%,transparent_85%,#ffffff_100%)] opacity-80"></div>
            
            <div className="relative bg-white p-6 rounded-[2rem] flex flex-col justify-between z-10 h-full min-h-[220px]">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-9 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-xl font-variation-fill">location_on</span>
                  </div>
                  <h3 className="font-bold text-base font-display text-background-dark uppercase tracking-widest">LOCALIZAÇÃO</h3>
                </div>
                
                <div className="space-y-1 mb-4">
                  <p className="text-[14px] text-background-dark/70 font-semibold leading-tight">Rua Piracaia, 237 - Marechal Hermes</p>
                  <p className="text-[14px] text-background-dark/70 font-semibold leading-tight">Rio de Janeiro, RJ</p>
                </div>
              </div>
              
              <div className="w-full h-32 rounded-2xl bg-background-dark/5 overflow-hidden border border-background-dark/10 relative">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://i.postimg.cc/nrk64jgc/end-bolaodocorte.png" 
                  alt="Mapa Localização"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
