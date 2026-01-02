
import React from 'react';

const Partners: React.FC = () => {
  const partners = [
    {
      name: 'Единая Россия',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/United_Russia_party_logo.svg',
    },
    {
      name: 'Государственная Дума РФ',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Logo_of_the_State_Duma.svg/1200px-Logo_of_the_State_Duma.svg.png',
    },
    {
      name: 'Правительство Москвы',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Coat_of_Arms_of_Moscow.svg/1024px-Coat_of_Arms_of_Moscow.svg.png',
    }
  ];

  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-16">СТРАТЕГИЧЕСКИЕ ПАРТНЕРЫ</p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 lg:gap-32">
          {partners.map((partner) => (
            <div key={partner.name} className="group relative flex flex-col items-center">
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-16 md:h-20 w-auto object-contain grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-max text-[8px] font-black uppercase tracking-widest text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {partner.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
