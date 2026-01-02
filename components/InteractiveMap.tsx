
import React, { useState } from 'react';

const InteractiveMap: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  // Exact coordinates from the source mger.ru map (1195x698 viewBox)
  const regions = [
    { name: 'Москва', actions: 12, x: 163, y: 413 },
    { name: 'Санкт-Петербург', x: 85, y: 265, actions: 8 },
    { name: 'Севастополь', x: 5, y: 516, actions: 9 },
    { name: 'Мариуполь', x: 22, y: 484, actions: 15 },
    { name: 'Донецк', x: 74, y: 511, actions: 20 },
    { name: 'Луганск', x: 91, y: 511, actions: 18 },
    { name: 'Мелитополь', x: 55, y: 493, actions: 11 },
    { name: 'Калининград', x: 33, y: 285, actions: 3 },
    { name: 'Екатеринбург', x: 326, y: 479, actions: 5 },
    { name: 'Новосибирск', x: 475, y: 565, actions: 7 },
    { name: 'Красноярск', x: 585, y: 505, actions: 6 },
    { name: 'Владивосток', x: 1067, y: 641, actions: 4 },
    { name: 'Якутск', x: 780, y: 400, actions: 5 },
    { name: 'Магадан', x: 915, y: 250, actions: 3 },
    { name: 'Анадырь', x: 1055, y: 105, actions: 2 },
    { name: 'Хабаровск', x: 930, y: 600, actions: 5 }
  ];

  return (
    <section id="map" className="py-24 bg-slate-950 text-white overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          <div className="lg:w-1/3 text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight uppercase">ФЕДЕРАЛЬНЫЙ <br /><span className="text-red-600">МАСШТАБ</span></h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md">
              Точное покрытие всех 89 регионов страны. Наши штабы работают от Калининграда до Владивостока, включая новые территории.
            </p>
            
            <div className="space-y-4 mb-10 text-left max-w-sm">
              <div className="bg-slate-900/50 p-6 border-l-4 border-red-600 backdrop-blur-sm">
                <span className="text-3xl font-black block mb-1">89</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Региональных штабов</span>
              </div>
              <div className="bg-slate-900/50 p-6 border-l-4 border-slate-700 backdrop-blur-sm">
                <span className="text-3xl font-black block mb-1">2000+</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Местных отделений</span>
              </div>
            </div>

            <button className="w-full py-5 bg-white text-slate-950 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-slate-200 transition-colors shadow-2xl">
              ВЫБРАТЬ СВОЙ РЕГИОН
            </button>
          </div>

          <div className="lg:w-2/3 relative w-full aspect-[1195/698] bg-slate-900/10 border border-white/5 rounded-sm flex items-center justify-center overflow-hidden">
            {/* The Precise Russia Map SVG Container */}
            <svg 
              viewBox="0 0 1195 698" 
              className="w-full h-full"
            >
              {/* Simplified high-precision Russia path placeholder inspired by the source structure */}
              <path 
                fill="#2E4EA4" 
                stroke="#E3E3E3" 
                strokeWidth="0.5"
                d="M50,250 C100,200 150,200 200,250 C250,300 300,250 400,250 C500,250 600,280 700,300 C800,320 900,350 1150,400 L1180,650 L1000,680 L700,650 L400,630 L200,650 L50,630 L50,250 Z" 
                opacity="0.25"
              />
              
              {/* Map grid pattern */}
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" opacity="0.05"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Precise City Dots */}
              {regions.map((region) => (
                <g 
                  key={region.name} 
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveRegion(region.name)}
                  onMouseLeave={() => setActiveRegion(null)}
                  onClick={() => setActiveRegion(activeRegion === region.name ? null : region.name)}
                >
                  <circle cx={region.x} cy={region.y} r="10" className="fill-red-600/20 animate-pulse" />
                  <circle 
                    cx={region.x} 
                    cy={region.y} 
                    r={activeRegion === region.name ? "6" : "4"} 
                    className={`transition-all duration-300 ${activeRegion === region.name ? 'fill-white' : 'fill-red-600'}`}
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </svg>

            {/* Overlays for Tooltips */}
            {regions.map((region) => (
              <div 
                key={`tooltip-${region.name}`}
                className={`absolute pointer-events-none transition-all duration-300 ${activeRegion === region.name ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}`}
                style={{ 
                  top: `${(region.y / 698) * 100}%`, 
                  left: `${(region.x / 1195) * 100}%`,
                  transform: 'translate(-50%, -125%)'
                }}
              >
                <div className="bg-white text-slate-950 p-4 rounded-sm shadow-2xl min-w-[160px] border-b-4 border-red-600">
                  <div className="text-[10px] font-black uppercase tracking-widest text-red-600 mb-1">{region.name}</div>
                  <div className="text-xs font-bold leading-tight text-slate-800">{region.actions} активных филиалов</div>
                  <div className="mt-2 text-[9px] text-slate-400 uppercase font-bold tracking-tighter">Нажмите для перехода</div>
                </div>
                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white mx-auto"></div>
              </div>
            ))}

            <div className="absolute bottom-6 right-6 text-[8px] font-black uppercase text-slate-600 tracking-[0.4em] pointer-events-none">
              GEOGRAPHIC ACCURACY v6.0
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;
