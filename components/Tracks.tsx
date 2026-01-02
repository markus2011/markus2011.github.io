
import React from 'react';
import { TRACKS } from '../constants';

const Tracks: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Выбор направления</h2>
          <div className="h-1.5 w-24 bg-red-600"></div>
          <p className="text-slate-500 mt-8 max-w-2xl text-lg leading-relaxed">
            Мы развиваем страну через конкретные действия. Выбери трек, в котором ты хочешь стать лучшим и получить реальный опыт.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {TRACKS.map((track) => (
            <div 
              key={track.id} 
              className="p-10 border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 transition-colors flex flex-col h-full"
            >
              <div className="text-red-600 mb-8">
                {track.icon}
              </div>
              <h3 className="text-lg font-bold mb-4 tracking-tight leading-snug">{track.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow">
                {track.description}
              </p>
              <a href="#" className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-950 hover:text-red-600 transition-colors">
                Узнать больше 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tracks;
