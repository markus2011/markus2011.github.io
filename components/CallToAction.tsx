
import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-24 bg-red-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Готов начать свой путь?</h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed">
          Присоединяйся к самому масштабному молодежному движению страны. Твои идеи и инициативы найдут поддержку здесь.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-slate-950 text-white px-12 py-5 font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-colors">
            Заполнить анкету
          </button>
          <button className="border-2 border-white text-white px-12 py-5 font-black text-xs uppercase tracking-widest hover:bg-white hover:text-red-600 transition-colors">
            Смотреть проекты
          </button>
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Юридическая поддержка</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Профессиональный рост</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Сильное окружение</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
