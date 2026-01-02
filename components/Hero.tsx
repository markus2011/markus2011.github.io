
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    // Buttons appear after a delay as requested
    const timer = setTimeout(() => setShowButtons(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-32 overflow-hidden bg-slate-950">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555436169-20e93ea9a7ff?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/90 to-transparent"></div>
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-red-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-24">
          
          {/* Main Content - Force Left Alignment on Mobile */}
          <div className="w-full text-left max-w-4xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80 whitespace-nowrap">Твоя энергия — сила страны</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] mb-8 tracking-tighter uppercase">
              СТРОИМ <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">БУДУЩЕЕ</span> <br />
              <span className="relative inline-block">
                ВМЕСТЕ
                <span className="absolute -bottom-2 left-0 w-full h-1.5 bg-red-600"></span>
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-medium">
              «Молодая Гвардия» — это платформа для тех, кто не боится ответственности и готов действовать.
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-start transition-all duration-1000 transform ${showButtons ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <button className="bg-red-600 text-white px-10 py-5 rounded-[2px] font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 active:scale-95">
                Вступить в МГЕР
              </button>
              <button className="bg-white/5 border border-white/20 text-white px-10 py-5 rounded-[2px] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-sm active:scale-95">
                Найти проект
              </button>
            </div>
          </div>

          {/* Stats Column - Force Left Alignment on Mobile */}
          <div className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-10 sm:gap-4 lg:gap-14 border-l-2 lg:border-l-4 border-red-600 pl-8 pb-10">
            <div className="text-left">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter">89</div>
              <div className="text-[10px] lg:text-[12px] uppercase font-bold tracking-[0.3em] text-slate-500 mt-2">Регионов <br className="hidden lg:block"/>России</div>
            </div>
            <div className="text-left">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter">+200k</div>
              <div className="text-[10px] lg:text-[12px] uppercase font-bold tracking-[0.3em] text-slate-500 mt-2">Активных <br className="hidden lg:block"/>участников</div>
            </div>
            <div className="text-left">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter">500+</div>
              <div className="text-[10px] lg:text-[12px] uppercase font-bold tracking-[0.3em] text-slate-500 mt-2">Реализованных <br className="hidden lg:block"/>проектов</div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Patriotic bottom border - Flag of Russia */}
      <div className="absolute bottom-0 left-0 w-full h-2 flex">
        <div className="flex-1 bg-white"></div>
        <div className="flex-1 bg-blue-600"></div>
        <div className="flex-1 bg-red-600"></div>
      </div>
    </section>
  );
};

export default Hero;
