export type CategoryKey = 'morphotype' | 'lyticAbility' | 'subspecies' | 'strains' | 'infectivityCoverage';

export interface Category {
  name: string;
  weight: number;
  options: string[];
}

export interface Categories {
  [key: string]: Category;
}

export interface PhageProfile {
  morphotype: string[];
  lyticAbility: string[];
  subspecies: string[];
  strains: string[];
  infectivityCoverage: string[];
}

export interface PhageData {
  [phageName: string]: PhageProfile;
}

export interface BacteriaProfile {
  morphotype: string[];
  lyticAbility: string[];
  subspecies: string[];
  strains: string[];
  infectivityCoverage: string[];
}

export interface MatchedCategory {
  category: string;
  matchCount: number;
  score: number;
  weight: number;
  matched: string[];
}

export interface PhageMatch {
  name: string;
  score: number;
  matchedCategories: MatchedCategory[];
}

export interface Weights {
  morphotype: number;
  lyticAbility: number;
  subspecies: number;
  strains: number;
  infectivityCoverage: number;
}