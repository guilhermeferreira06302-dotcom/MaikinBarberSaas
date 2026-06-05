
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';

interface ServicesProps {
  onSelectService?: (service: Service) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = SERVICES.filter(service => 
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white bg-gradient-to-b from-white via-[#f9f3ee] to-[#ece0d1] p-4 space-y-8 pb-24">
      <div className="mb-6 pt-4">
        <h1 className="text-4xl font-bold font-display mb-2 text-background-dark uppercase tracking-tight">Nossos Serviços</h1>
        <p className="text-accent-wood/70 font-medium">Cuidados artesanais para o cavalheiro moderno.</p>
        <div className="h-1 w-20 bg-primary mt-4 mb-8 rounded-full"></div>
        
        {/* Search Bar */}
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-accent-wood/50">search</span>
          <input 
            type="text" 
            placeholder="Pesquisar serviço..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-accent-wood/20 text-background-dark rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm placeholder:text-accent-wood/40 font-medium"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
          <div key={service.id} className="relative p-[2px] overflow-hidden rounded-[2.2rem] group transition-transform active:scale-[0.98] shadow-xl shadow-accent-wood/10">
            {/* Double Neon Border Animation for the Card */}
            <div className="absolute inset-[-1000%] animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_20%,#d8770c_50%,transparent_80%,#d8770c_100%)] opacity-30 group-hover:opacity-100"></div>
            <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite_reverse] bg-[conic-gradient(from_180deg_at_50%_50%,#d8770c_0%,transparent_25%,#d8770c_50%,transparent_75%,#d8770c_100%)] opacity-20 group-hover:opacity-80"></div>
            
            <div className="relative bg-background-dark p-6 rounded-[2.1rem] flex flex-col justify-between border border-white/5 h-full">
              {/* Header do Card: Título e Preço */}
              <div className="flex justify-between items-center gap-4 mb-2">
                <h3 className="font-bold text-xl text-cream uppercase tracking-wide group-hover:text-white transition-colors flex-1">{service.name}</h3>
                <span className="text-primary font-black text-xl shrink-0 whitespace-nowrap">R$ {service.price}</span>
              </div>
              
              <p className="text-cream/60 text-sm mb-5 leading-relaxed font-medium line-clamp-2 flex-1">
                {service.description}
              </p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 font-bold uppercase tracking-widest">
                  <span className="material-symbols-outlined text-base text-primary">schedule</span>
                  <span className="text-white text-sm">{service.duration} min</span>
                </div>
                
                {/* Double Neon Wrapper for Button */}
                <div className="relative p-[1.5px] overflow-hidden rounded-xl transition-all active:scale-95 group/btn">
                  {/* Button Double Neon Beams */}
                  <div className="absolute inset-[-300%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_20%,#d8770c_50%,transparent_80%,#d8770c_100%)] opacity-100"></div>
                  <div className="absolute inset-[-300%] animate-[spin_2s_linear_infinite_reverse] bg-[conic-gradient(from_180deg_at_50%_50%,#d8770c_0%,transparent_25%,#d8770c_50%,transparent_75%,#d8770c_100%)] opacity-70"></div>
                  
                  {/* The Button Content */}
                  <button 
                    onClick={() => onSelectService?.(service)}
                    className="relative px-6 py-3 rounded-[0.65rem] font-black text-[10px] uppercase tracking-[0.15em] bg-white text-primary hover:bg-primary hover:text-white transition-all duration-300 w-full whitespace-nowrap shadow-xl"
                  >
                    Agendar Agora
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Product Promotion with Adjusted Colors for Light Background */}
      <div className="relative p-[1px] overflow-hidden rounded-3xl mt-12 mb-10 shadow-2xl shadow-accent-wood/10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent-wood/40 opacity-50"></div>
        <div className="relative bg-background-dark p-8 rounded-[1.4rem] border border-white/10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-black mb-3 text-cream uppercase tracking-tight">Produtos Premium</h3>
            <p className="text-cream/70 text-sm mb-6 max-w-md">Mantenha seu estilo impecável entre as visitas com nossa linha de produtos artesanais de alta performance.</p>
            <button className="bg-primary text-white px-8 py-3.5 rounded-2xl font-black text-xs hover:brightness-110 transition-all uppercase tracking-[0.2em] shadow-lg shadow-primary/20 active:scale-95">
              Explorar Loja
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
