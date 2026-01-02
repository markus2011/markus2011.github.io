
import React from 'react';

const Leadership: React.FC = () => {
  const leaders = [
    { name: 'Антон Демидов', role: 'Председатель МГЕР', img: 'https://i.pravatar.cc/300?u=demidov' },
    { name: 'Александр Амелин', role: 'Руководитель Центрального штаба', img: 'https://i.pravatar.cc/300?u=amelin' },
    { name: 'Иван Дзюбан', role: 'Заместитель Председателя', img: 'https://i.pravatar.cc/300?u=dzyuban' },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-4">Команда развития</h2>
        <div className="h-1 w-20 bg-red-600 mx-auto mb-16"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {leaders.map((leader) => (
            <div key={leader.name} className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-sm grayscale hover:grayscale-0 transition-all duration-500">
                <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-lg font-bold mb-1">{leader.name}</h4>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{leader.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
