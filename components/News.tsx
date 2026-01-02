
import React from 'react';
import { NEWS } from '../constants';

const News: React.FC = () => {
  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header - Centered on Mobile */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">СОБЫТИЯ</h2>
            <div className="h-1.5 w-24 bg-red-600"></div>
          </div>
          <a href="#" className="font-black text-slate-400 hover:text-red-600 transition-colors uppercase tracking-[0.3em] text-[10px] pb-1">
            Смотреть все →
          </a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {NEWS.map((item) => (
            <div key={item.id} className="flex flex-col group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-slate-100 rounded-[1px]">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute top-0 left-0 bg-red-600 text-white text-[9px] font-black uppercase px-4 py-2 tracking-[0.2em]">
                  {item.category}
                </div>
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-4">{item.date}</div>
              <h3 className="text-xl md:text-2xl font-black mb-6 leading-tight transition-colors duration-300 group-hover:text-red-600">
                {item.title}
              </h3>
              <div className="mt-auto inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 group-hover:translate-x-2 transition-transform duration-300">
                Подробнее 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
