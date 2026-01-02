
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tracks from './components/Tracks';
import InteractiveMap from './components/InteractiveMap';
import News from './components/News';
import Leadership from './components/Leadership';
import Partners from './components/Partners';
import SocialFeed from './components/SocialFeed';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    return () => {
      fadeElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="relative antialiased bg-white selection:bg-red-600 selection:text-white">
      <Header />
      
      <main>
        <Hero />
        
        <div className="fade-in">
          <Tracks />
        </div>
        
        <div className="fade-in">
          <InteractiveMap />
        </div>

        <div className="fade-in">
          <CallToAction />
        </div>
        
        <div className="fade-in">
          <News />
        </div>

        <div className="fade-in">
          <Leadership />
        </div>
        
        <div className="fade-in">
          <Partners />
        </div>

        <div className="fade-in">
          <SocialFeed />
        </div>
      </main>

      <Footer />

      {/* Persistent Call-to-Action for Mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 sm:hidden">
        <button className="bg-red-600 text-white px-8 py-4 rounded-sm font-black text-xs uppercase tracking-widest shadow-2xl">
          Вступить в МГЕР
        </button>
      </div>
    </div>
  );
};

export default App;
