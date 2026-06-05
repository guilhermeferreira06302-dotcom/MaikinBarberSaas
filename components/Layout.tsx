
import React, { useState } from 'react';
import { AppTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-cream relative overflow-x-hidden">
      {/* Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Side Menu (Drawer / Fixed Desktop Sidebar) */}
      <div className={`fixed top-0 left-0 h-full w-72 md:w-80 bg-background-dark border-r border-white/5 z-[70] md:z-40 transform transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none md:translate-x-0 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full overflow-y-auto no-scrollbar">
          {/* Header Mobile: Informações & Close */}
          <div className="flex justify-between items-center mb-8 md:hidden">
            <h3 className="text-primary font-bold tracking-widest uppercase text-xs">Informações</h3>
            <button onClick={() => setIsMenuOpen(false)} className="text-cream/40 hover:text-white transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Header Desktop: Logo */}
          <div className="hidden md:flex items-center mb-8 pb-6 border-b border-white/5 cursor-pointer" onClick={() => onTabChange(AppTab.HOME)}>
            <div className="flex flex-col -space-y-1.5 pt-1">
              <span className="text-cream/50 text-[9px] font-black leading-none tracking-[0.6em] font-display uppercase ml-0.5">Maikin</span>
              <span className="text-primary text-[26px] font-black leading-tight tracking-tight font-display uppercase">Barber</span>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            {/* Menu de Navegação - Topo no Desktop */}
            <div>
              <h3 className="text-primary font-bold tracking-widest uppercase text-[10px] mb-3 ml-2 opacity-50 hidden md:block">Navegação</h3>
              <nav className="space-y-1">
                <button 
                  onClick={() => { onTabChange(AppTab.HOME); setIsMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all font-bold uppercase text-[11px] tracking-widest flex items-center gap-3 group ${
                    activeTab === AppTab.HOME 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-cream/60 hover:bg-white/5 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl group-hover:scale-105 transition-transform">home</span> Início
                </button>
                <button 
                  onClick={() => { onTabChange(AppTab.SERVICES); setIsMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all font-bold uppercase text-[11px] tracking-widest flex items-center gap-3 group ${
                    activeTab === AppTab.SERVICES 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-cream/60 hover:bg-white/5 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl group-hover:scale-105 transition-transform">content_cut</span> Serviços
                </button>
                <button 
                  onClick={() => { onTabChange(AppTab.SCHEDULE); setIsMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all font-bold uppercase text-[11px] tracking-widest flex items-center gap-3 group ${
                    activeTab === AppTab.SCHEDULE 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'text-cream/60 hover:bg-white/5 hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl group-hover:scale-105 transition-transform">event_note</span> Agenda
                </button>
              </nav>
            </div>

            {/* Quadro de Horários */}
            <div className="leather-texture p-6 rounded-2xl border border-white">
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
                <h3 className="font-bold text-base font-display text-cream uppercase">Horários</h3>
              </div>
              <div className="space-y-4 text-xs text-cream/70">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Segunda a Sexta</span>
                  <span className="font-bold text-white">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Sábados</span>
                  <span className="font-bold text-white">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-cream/30">
                  <span>Domingos</span>
                  <span>Fechado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5 flex flex-col items-center gap-4">
            {/* Instagram Link no Desktop */}
            <button 
              onClick={() => window.open('https://www.instagram.com/maikin_barber/', '_blank')}
              className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cream/50 hover:text-primary transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              @maikin_barber
            </button>
            <p className="text-[10px] text-cream/30 uppercase tracking-[0.2em] text-center italic">
              Excelência em Barbearia
            </p>
          </div>
        </div>
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-50 flex md:hidden items-center bg-background-light dark:bg-background-dark px-4 py-2 justify-between border-b border-white/5">
        {/* Menu Left */}
        <div 
          onClick={() => setIsMenuOpen(true)}
          className="text-primary flex size-12 shrink-0 items-center justify-start cursor-pointer hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </div>

        {/* Logo Space - Matching Screenshot precisely */}
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center cursor-pointer" onClick={() => onTabChange(AppTab.HOME)}>
            <div className="flex flex-col -space-y-1.5 pt-1 items-center">
              <span className="text-cream/50 text-[8px] font-black leading-none tracking-[0.6em] font-display uppercase ml-0.5">Maikin</span>
              <span className="text-primary text-[24px] font-black leading-tight tracking-tight font-display uppercase">Barber</span>
            </div>
          </div>
        </div>

        {/* Action Right - Instagram Button (Account button removed) */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => window.open('https://www.instagram.com/maikin_barber/', '_blank')}
            className="flex items-center justify-center rounded-lg size-10 bg-transparent text-cream hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={`flex-1 md:ml-80 ${activeTab === AppTab.SERVICES ? 'min-h-screen' : 'pb-24 md:pb-10 min-h-screen'}`}>
        <div className={activeTab === AppTab.SERVICES ? "w-full" : "max-w-6xl mx-auto px-4 md:px-8 py-6 w-full"}>
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-white/5 px-6 pt-2 pb-4 flex justify-between items-center z-50">
        <NavItem 
          icon="home" 
          label="Início" 
          isActive={activeTab === AppTab.HOME} 
          onClick={() => onTabChange(AppTab.HOME)} 
        />
        <NavItem 
          icon="content_cut" 
          label="Serviços" 
          isActive={activeTab === AppTab.SERVICES} 
          onClick={() => onTabChange(AppTab.SERVICES)} 
        />
        <NavItem 
          icon="event_note" 
          label="Agenda" 
          isActive={activeTab === AppTab.SCHEDULE} 
          onClick={() => onTabChange(AppTab.SCHEDULE)} 
        />
      </nav>
    </div>
  );
};

interface NavItemProps {
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-0.5 transition-all ${isActive ? 'text-primary scale-105' : 'text-cream/40'}`}
  >
    <span className={`material-symbols-outlined text-[22px] ${isActive ? 'font-variation-fill' : ''}`}>{icon}</span>
    <span className="text-[9px] font-bold uppercase tracking-tight">{label}</span>
  </button>
);

export default Layout;
