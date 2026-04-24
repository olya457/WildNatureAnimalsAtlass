export type AnimalCategory = 'Mammals' | 'Birds' | 'Reptiles';

export type ConservationStatus =
  | 'Least Concern'
  | 'Near Threatened'
  | 'Vulnerable'
  | 'Endangered'
  | 'Critically Endangered'
  | 'Extinct in the Wild';

export interface AnimalTaxonomy {
  kingdom: string;
  phylum: string;
  class: string;
  order: string;
  family: string;
}

export type BiomeId =
  | 'rainforest'
  | 'savanna'
  | 'tundra'
  | 'ocean'
  | 'desert'
  | 'mountains'
  | 'wetlands'
  | 'temperate-forest';

export interface Animal {
  id: string;
  name: string;
  scientificName: string;
  type: string;
  habitat: string;
  description: string;
  funFact: string;
  category: AnimalCategory;
  biome: BiomeId;
  imageKey: string;
  coordinates: { latitude: number; longitude: number };
  diet: string;
  lifespan: string;
  size: string;
  weight: string;
  conservationStatus: ConservationStatus;
  region: string;
  taxonomy: AnimalTaxonomy;
  adaptations: string[];
  behavior: string;
  threats: string[];
  interestingFacts: string[];
}

export interface Biome {
  id: BiomeId;
  name: string;
  emoji: string;
  shortDescription: string;
  climate: string;
  location: string;
  keyFeatures: string[];
  description: string;
  conservationThreats: string[];
}

export type GlossaryCategory =
  | 'Biology'
  | 'Ecology'
  | 'Conservation'
  | 'Behavior'
  | 'Anatomy';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: GlossaryCategory;
  definition: string;
  example: string;
}

export interface QuizQuestion {
  id: string;
  category: 'Biology' | 'Conservation' | 'Behavior' | 'Habitat' | 'Taxonomy';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  imageKey: string;
}

export interface AnimalFact {
  id: string;
  topic: string;
  text: string;
}

export type NoteContextType = 'animal' | 'biome' | 'term' | 'free';

export interface StudyNote {
  id: string;
  title: string;
  text: string;
  contextType: NoteContextType;
  contextId: string | null;
  contextLabel: string | null;
  createdAt: number;
  updatedAt: number;
}

export type RootStackParamList = {
  Loading: undefined;
  Onboarding: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Learn: undefined;
  Biomes: undefined;
  Glossary: undefined;
  Quiz: undefined;
  Library: undefined;
};

export type LearnStackParamList = {
  LearnList: undefined;
  AnimalDetail: { animalId: string };
};

export type BiomesStackParamList = {
  BiomesList: undefined;
  BiomeDetail: { biomeId: BiomeId };
  BiomeAnimalDetail: { animalId: string };
};
