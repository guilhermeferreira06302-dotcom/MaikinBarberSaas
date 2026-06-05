
import React from 'react';

interface MaikinBioProps {
  onBack: () => void;
  onBookNow: () => void;
}

const MaikinBio: React.FC<MaikinBioProps> = ({ onBack, onBookNow }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-screen bg-background-dark text-cream selection:bg-primary selection:text-white pb-10">
      {/* Botão Voltar Fixo */}
      <div className="fixed top-0 left-0 md:left-80 right-0 z-50 p-6 pointer-events-none">
        <button 
          onClick={onBack}
          className="size-12 rounded-full bg-black/40 backdrop-blur-xl flex items-center justify-center text-primary pointer-events-auto active:scale-90 transition-all border border-white/5 shadow-2xl"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
      </div>

      {/* Seção 0: Capa de Impacto */}
      <section className="relative w-full h-[85vh] flex flex-col justify-center items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("https://i.postimg.cc/Y263Xw9v/Gemini-Generated-Image-f4arkjf4arkjf4ar.png")`,
          }}
        />
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-background-dark via-transparent to-black/30" />
        
        {/* Bloco de texto centralizado contendo o nome e as setas agora unificados */}
        <div className="relative z-10 text-center space-y-2 px-6">
          <span className="text-primary text-[10px] font-black tracking-[0.8em] uppercase block animate-in slide-in-from-bottom duration-1000">A Jornada</span>
          <h1 className="text-6xl sm:text-8xl font-black font-display uppercase tracking-tighter leading-none">
            Maikin <br/><span className="text-primary">Barber</span>
          </h1>
          <div className="h-px w-16 bg-primary/40 mx-auto mt-4"></div>

          {/* Seta de rolagem triplicada e alinhada horizontalmente agora bem embaixo do nome */}
          <div className="pt-10 flex justify-center items-center gap-0 opacity-60 animate-bounce">
            <span className="material-symbols-outlined text-primary text-5xl">expand_more</span>
            <span className="material-symbols-outlined text-primary text-5xl">expand_more</span>
            <span className="material-symbols-outlined text-primary text-5xl">expand_more</span>
          </div>
        </div>
      </section>

      {/* Seção 1: O Início (Compactada) */}
      <section className="relative w-full py-16 px-8 flex flex-col justify-center overflow-hidden">
        <div className="relative z-10 animate-in fade-in slide-in-from-left duration-1000">
          <span className="text-primary text-[11px] font-black tracking-[0.6em] uppercase mb-1.5 block">Mestre Taper Fade</span>
          <h1 className="text-5xl sm:text-7xl font-black font-display uppercase leading-[0.8] tracking-tighter">
            Maycon <br/><span className="text-primary">Silva</span>
          </h1>
          <div className="mt-4 space-y-3">
            <p className="text-cream text-lg font-medium leading-tight max-w-[280px]">
              "Fala, pessoal! No ramo sou conhecido como Maikin, e vim contar minha trajetória."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary"></div>
              <p className="text-cream/60 text-[10px] font-black tracking-[0.3em] uppercase">Mais de 3 Anos de Experiência</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: O Sacrifício (Altura Ajustada) */}
      <section className="relative min-h-[70vh] py-20 flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-fixed bg-center"
          style={{
            backgroundImage: `url("https://i.postimg.cc/SszZQ2mk/Gemini-Generated-Image-odmipkodmipkodmi.png")`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/40 to-background-dark" />
        
        <div className="relative z-10 px-8 max-w-lg space-y-2">
          <div className="space-y-0.5">
            <h3 className="text-primary font-black uppercase tracking-[0.3em] text-xs">A Escolha</h3>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase leading-none">De Entregador <br/>à Navalha</h2>
          </div>
          <div className="space-y-3 text-cream/70 text-lg leading-relaxed font-medium">
            <p>
              Trabalhei como entregador e em farmácia até surgir a chance do curso de barbeiro. Eu não pensei duas vezes.
            </p>
            <div className="bg-primary/10 border-l-4 border-primary p-3.5 rounded-r-xl">
              <p className="text-sm italic leading-snug">
                "Trabalhava na farmácia durante a semana para pagar o curso aos domingos. Foi esforço, dedicação e persistência."
              </p>
            </div>
            <p className="text-white font-bold">
              "Foi a melhor escolha que fiz na minha vida."
            </p>
          </div>
        </div>
      </section>

      {/* Seção 3: Fraternidade e Time (Altura Ajustada) */}
      <section className="relative min-h-[70vh] py-20 flex items-center justify-end overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-fixed bg-center"
          style={{
            backgroundImage: `url("https://i.postimg.cc/fL0HWtDF/Gemini-Generated-Image-5njx355njx355njx.png")`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/60 to-background-dark" />
        
        <div className="relative z-10 px-8 max-w-lg text-right space-y-2">
          <div className="space-y-0.5 flex flex-col items-end">
            <h3 className="text-primary font-black uppercase tracking-[0.3em] text-xs">O Caminho</h3>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase leading-none">Família & <br/>Talento</h2>
          </div>
          <div className="space-y-3 text-cream/70 text-lg leading-relaxed font-medium">
            <p>
              Na Osama Barbearia, ganhei irmãos para a vida. Foi um começo marcante que me mostrou que eu estava no caminho certo.
            </p>
            <p>
              Hoje, na equipe <span className="text-primary font-bold">Bolão do Corte</span>, coloco em prática todo o meu talento e dedicação em cada detalhe.
            </p>
          </div>
          <div className="flex justify-end gap-4 pt-1">
             <span className="text-cream/40 text-[10px] font-bold uppercase tracking-widest italic">A Evolução Continua</span>
             <div className="h-px w-12 bg-primary self-center"></div>
          </div>
        </div>
      </section>

      {/* Seção 4: Fé e Propósito (Compactada) */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center text-center px-8">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("https://i.postimg.cc/wvsWxy9K/Gemini-Generated-Image-ku734gku734gku73.png")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/20 to-background-dark" />
        
        <div className="relative z-10 space-y-4 max-w-md -translate-y-16">
          <div className="space-y-2">
            <div className="flex flex-col items-center gap-1">
               <h3 className="text-primary font-black uppercase tracking-[0.4em] text-xs">Josué 1:9</h3>
               <div className="h-px w-10 bg-primary/30"></div>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight leading-tight">
              "Seja Forte e <br/><span className="text-primary">Corajoso</span>"
            </h2>
            <p className="text-cream/80 text-sm leading-relaxed italic px-4">
              "Não se apavore nem desanime, pois o Senhor, o seu Deus, estará com você por onde você andar."
            </p>
          </div>

          <div className="w-full pt-4">
            <div className="relative p-[2px] overflow-hidden rounded-2xl group active:scale-95 transition-all shadow-2xl shadow-primary/30 w-full">
              <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_15%,transparent_35%,#d8770c_50%,transparent_65%,transparent_85%,#d8770c_100%)]"></div>
              <button 
                onClick={onBookNow}
                className="relative w-full py-5 bg-white text-primary rounded-[0.9rem] font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 z-10"
              >
                <span className="material-symbols-outlined font-variation-fill">calendar_month</span>
                Agendar com Maikin
              </button>
            </div>
          </div>

          <footer className="pt-4 opacity-30">
            <p className="text-[10px] font-black uppercase tracking-[0.5em]">Maikin Barber • Marechal Hermes • RJ</p>
          </footer>
        </div>
      </section>
    </div>
  );
};

export default MaikinBio;
