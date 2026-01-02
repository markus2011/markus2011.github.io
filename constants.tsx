
import React from 'react';

export const COLORS = {
  primary: '#003399', 
  accent: '#e30613',  
  dark: '#0f172a',    
};

export const LOGO_URL = 'https://mger.ru/upload/medialibrary/b22/b22d23825f5ef2e4e985620501c32f77.png';

export const TRACKS = [
  {
    id: 'volunteer',
    title: 'Волонтёрская деятельность',
    description: 'Гуманитарные миссии, помощь ветеранам и социальное служение.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    id: 'patriot',
    title: 'Патриотическое воспитание',
    description: 'Сохранение исторической памяти и воспитание любви к Родине.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-7h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    id: 'international',
    title: 'Международная деятельность',
    description: 'Развитие связей с молодежными организациями других стран.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'media',
    title: 'Медиа и IT',
    description: 'Создание контента, работа с инфоповодами и цифровые проекты.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'ecology',
    title: 'Экология',
    description: 'Экологические акции, защита природы и устойчивое развитие.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'sport',
    title: 'Спорт и ЗОЖ',
    description: 'Марафоны, турниры и популяризация здорового образа жизни.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'politics',
    title: 'Политика',
    description: 'ПолитЗавод, кадровые лифты и участие в выборах.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export const NEWS = [
  {
    id: 1,
    category: 'Социальная миссия',
    title: 'Новогодний десант единства: МГЕР доставила подарки детям в новые регионы',
    image: 'https://picsum.photos/seed/mger1/800/600',
    date: '28 Дек 2024',
  },
  {
    id: 2,
    category: 'Карьерный лифт',
    title: 'Старт кадрового проекта "ПолитЗавод-2026": Твой путь в Госдуму начинается здесь',
    image: 'https://picsum.photos/seed/mger2/800/600',
    date: '15 Янв 2025',
  },
  {
    id: 3,
    category: 'Современные навыки',
    title: 'Курс на технологии: открыта запись в школу операторов БПЛА для волонтеров',
    image: 'https://picsum.photos/seed/mger3/800/600',
    date: '20 Янв 2025',
  },
];
