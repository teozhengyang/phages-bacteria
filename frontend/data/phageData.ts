import { PhageData, Categories } from '../types';

export const phageData: PhageData = {
  Jabs1: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4', 'Mma7'],
    infectivityCoverage: ['>20%']
  },
  Jabs2: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab101', 'Mma4'],
    infectivityCoverage: ['NIL']
  },
  Jabs3: {
    morphotype: ['Smooth'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs'],
    strains: ['Mab5'],
    infectivityCoverage: ['NIL']
  },
  Jabs4: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab101', 'Mab5', 'Mma4'],
    infectivityCoverage: ['NIL']
  },
  Jabs5: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4'],
    infectivityCoverage: ['NIL']
  },
  Jabs6: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4'],
    infectivityCoverage: ['>20%']
  },
  Jabs7: {
    morphotype: ['Smooth'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs'],
    strains: ['Mab101', 'Mab5', 'Mma4'],
    infectivityCoverage: ['>20%']
  },
  Key2: {
    morphotype: ['Smooth'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key3: {
    morphotype: ['Smooth'],
    lyticAbility: ['NIL'],
    subspecies: ['Mmas'],
    strains: ['Mab5', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key4: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mmas'],
    strains: ['Mma4', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key5: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mmas'],
    strains: ['Mma4', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key6: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key7: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Rough'],
    subspecies: ['Mmas'],
    strains: ['Mma4'],
    infectivityCoverage: ['>20%']
  },
  Key8: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth', 'Lytic ability on Rough'],
    subspecies: ['Mabs'],
    strains: ['Mab5'],
    infectivityCoverage: ['NIL']
  },
  Key9: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key10: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key11: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['Lytic ability on Smooth'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4', 'Mma7'],
    infectivityCoverage: ['NIL']
  },
  Key13: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Smooth'],
    subspecies: ['Mabs'],
    strains: ['Mab5'],
    infectivityCoverage: ['NIL']
  },
  Jun13: {
    morphotype: ['Smooth'],
    lyticAbility: ['Lytic ability on Rough'],
    subspecies: ['Mabs'],
    strains: ['Mab5'],
    infectivityCoverage: ['NIL']
  },
  Jun14: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs'],
    strains: ['Mab5'],
    infectivityCoverage: ['NIL']
  },
  Jun15: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4'],
    infectivityCoverage: ['NIL']
  },
  Jun16: {
    morphotype: ['Smooth', 'Rough'],
    lyticAbility: ['NIL'],
    subspecies: ['Mabs', 'Mmas'],
    strains: ['Mab5', 'Mma4'],
    infectivityCoverage: ['NIL']
  }
};

export const defaultCategories: Categories = {
  morphotype: {
    name: 'Morphotype',
    weight: 3,
    options: ['Smooth', 'Rough']
  },
  lyticAbility: {
    name: 'Lytic Ability',
    weight: 2,
    options: ['Lytic ability on Smooth', 'Lytic ability on Rough', 'NIL']
  },
  subspecies: {
    name: 'Subspecies',
    weight: 1,
    options: ['Mabs', 'Mmas']
  },
  strains: {
    name: 'ST (Strains)',
    weight: 1,
    options: ['Mab5', 'Mab23', 'Mab62', 'Mab101', 'Mma4', 'Mma6', 'Mma7', 'Mma10']
  },
  infectivityCoverage: {
    name: 'Infectivity Coverage',
    weight: 1,
    options: ['>20%', 'NIL']
  }
};