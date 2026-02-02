export type PersonalityType =
  | 'bold-adventurer'
  | 'sweet-enthusiast'
  | 'zen-minimalist'
  | 'artisan-snob';

export interface Answer {
  text: string;
  personality: PersonalityType;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface PersonalityProfile {
  id: PersonalityType;
  name: string;
  tagline: string;
  coffee: string;
  image: string;
}

export interface PersonalityScores {
  'bold-adventurer': number;
  'sweet-enthusiast': number;
  'zen-minimalist': number;
  'artisan-snob': number;
}

export interface QuizResults {
  scores: PersonalityScores;
  primaryType: PersonalityType;
}
