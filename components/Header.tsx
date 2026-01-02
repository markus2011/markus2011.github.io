
import React, { useState, useEffect } from 'react';
import { LOGO_URL } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-slate-950 border-b border-white/5 py-3' : 'bg-slate-950/80 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="block">
            <img src={LOGO_URL} alt="МГЕР" className="h-8 md:h-10 w-auto object-contain" />
          </a>
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#projects" className="text-[10px] font-bold text-white/70 hover:text-white transition-colors uppercase tracking-[0.2em]">Направления</a>
            <a href="#map" className="text-[10px] font-bold text-white/70 hover:text-white transition-colors uppercase tracking-[0.2em]">Регионы</a>
            <a href="#news" className="text-[10px] font-bold text-white/70 hover:text-white transition-colors uppercase tracking-[0.2em]">Новости</a>
            <a href="#about" className="text-[10px] font-bold text-white/70 hover:text-white transition-colors uppercase tracking-[0.2em]">О нас</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block bg-red-600 text-white px-5 py-2 rounded-[2px] text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors">
            Личный кабинет
          </button>
          <button 
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-slate-950 border-t border-white/10 shadow-2xl py-6 px-4">
          <div className="flex flex-col gap-4">
            <a href="#projects" className="text-sm font-bold text-white py-3 border-b border-white/5 uppercase tracking-widest" onClick={() => setMobileMenuOpen(false)}>Направления</a>
            <a href="#map" className="text-sm font-bold text-white py-3 border-b border-white/5 uppercase tracking-widest" onClick={() => setMobileMenuOpen(false)}>Регионы</a>
            <a href="#news" className="text-sm font-bold text-white py-3 border-b border-white/5 uppercase tracking-widest" onClick={() => setMobileMenuOpen(false)}>Новости</a>
            <a href="#about" className="text-sm font-bold text-white py-3 border-b border-white/5 uppercase tracking-widest" onClick={() => setMobileMenuOpen(false)}>О нас</a>
            <button className="w-full bg-red-600 text-white py-4 rounded-[2px] font-black text-xs uppercase tracking-widest mt-4">
              Личный кабинет
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
