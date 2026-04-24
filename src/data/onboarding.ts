export type OnboardingSlide = {
  id: string;
  title: string;
  description: string;
  imageKey: string;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Discover Wild Animals',
    description: 'Explore unique species from all around the world.',
    imageKey: 'onboarding_1',
  },
  {
    id: '2',
    title: 'Learn Amazing Facts',
    description: 'Get surprising facts you’ve never heard before.',
    imageKey: 'onboarding_2',
  },
  {
    id: '3',
    title: 'Find Them on the Map',
    description: 'See where animals live with interactive locations.',
    imageKey: 'onboarding_3',
  },
  {
    id: '4',
    title: 'Play & Test Yourself',
    description: 'Take quizzes and discover your wild match.',
    imageKey: 'onboarding_4',
  },
  {
    id: '5',
    title: 'Have Fun Learning',
    description: 'Enjoy games, puzzles, and explore nature daily.',
    imageKey: 'onboarding_5',
  },
];