
export type Role = 'assistant' | 'user';

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
}

export enum Page {
  HOME = 'HOME',
  ELIGIBILITY = 'ELIGIBILITY',
  SCHEMES = 'SCHEMES',
  PORTALS = 'PORTALS',
  CHAT = 'CHAT'
}

export interface Scheme {
  id: string;
  name: string;
  category: string;
  beneficiary: string;
  summary: string;
  highlights: string[];
  url: string;
}

export interface Portal {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
}
