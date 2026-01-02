
import React from 'react';
import { LOGO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <img src={LOGO_URL} alt="МГЕР" className="h-12 w-auto mb-8 invert brightness-0" />
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Общероссийская общественная организация «Молодая Гвардия Единой России». Ведущая молодежная организация страны.
            </p>
            <div className="flex gap-4">
              {['vk', 'tg', 'yt'].map((s) => (
                <div key={s} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors uppercase text-[10px] font-bold">
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Организация</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Об организации</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Руководство</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Регионы</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Документы</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Проекты</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">ПолитЗавод</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Волонтерство</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Медиа Гвардия</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Спорт и ЗОЖ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Контакты</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>129110, г. Москва, <br />Банный переулок, д. 3</li>
              <li><a href="tel:+74950000000" className="hover:text-white transition-colors font-bold">+7 (495) 788-44-93</a></li>
              <li><a href="mailto:info@mger.ru" className="hover:text-white transition-colors">info@mger.ru</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-xs">
            © {new Date().getFullYear()} МГЕР. Все права защищены.
          </div>
          <div className="flex gap-8 text-slate-500 text-xs uppercase font-bold tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Пресс-центр</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
