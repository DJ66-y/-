import React from 'react';

export enum ViewState {
  HOME = 'HOME',
  DEMO = 'DEMO',
  DOCS = 'DOCS',
}

export interface DrawingStep {
  id: number;
  description: string;
  svgElement: React.ReactNode;
  delay?: number;
}

export interface DemoModule {
  id: string;
  title: string;
  category: string;
  description: string;
  knowledgePoint: string; // Renamed from painPoint
  icon: React.ReactNode;
  steps: DrawingStep[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}