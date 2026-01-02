
import React from 'react';

const SocialFeed: React.FC = () => {
  const posts = [
    { id: 1, user: 'Анна М.', platform: 'VK', text: 'Помогаем в гуманитарном центре. Энергия зашкаливает!', img: 'https://picsum.photos/seed/mgers1/400/400' },
    { id: 2, user: 'Игорь К.', platform: 'TG', text: 'ПолитЗавод — это крутой вызов. Готовимся к дебатам.', img: 'https://picsum.photos/seed/mgers2/400/400' },
    { id: 3, user: 'Ольга Р.', platform: 'VK', text: 'Сегодня наш волонтерский отряд в новых регионах.', img: 'https://picsum.photos/seed/mgers3/400/400' },
    { id: 4, user: 'Максим С.', platform: 'TG', text: 'Кибердружина в действии. Боремся с фейками.', img: 'https://picsum.photos/seed/mgers4/400/400' },
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black mb-4">Жизнь МГЕР в реальном времени</h2>
          <p className="text-slate-500">Следи за нашими активистами в соцсетях</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-[scroll_40s_linear_infinite] gap-6 w-max hover:[animation-play-state:paused]">
            {[...posts, ...posts].map((post, idx) => (
              <div key={`${post.id}-${idx}`} className="w-[300px] bg-slate-50 rounded-xl overflow-hidden border border-slate-100">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${post.user}`} alt={post.user} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{post.user}</div>
                    <div className="text-[10px] uppercase font-bold text-blue-500">{post.platform}</div>
                  </div>
                </div>
                <img src={post.img} alt="Post Content" className="w-full h-[200px] object-cover" />
                <div className="p-4 text-sm text-slate-600">
                  {post.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center gap-6">
          <a href="#" className="flex items-center gap-2 font-bold px-6 py-3 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
            <span className="text-blue-600 italic">VK</span> Сообщество
          </a>
          <a href="#" className="flex items-center gap-2 font-bold px-6 py-3 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors">
            <span className="text-sky-500 font-black italic">TG</span> Канал
          </a>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-324px * 4)); }
        }
      `}</style>
    </section>
  );
};

export default SocialFeed;
