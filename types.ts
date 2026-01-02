// Fix: Added React import to resolve "Cannot find namespace 'React'" error for React.ReactNode
import React from 'react';

export interface NewsItem {
  id: number;
  title: string;
  category: string;
  image: string;
  date: string;
}

export interface ActivityTrack {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface CounterData {
  label: string;
  value: string;
}
