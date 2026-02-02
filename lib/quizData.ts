import { Question, PersonalityProfile } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'What appeals to you most right now?',
    answers: [
      {
        text: 'Push myself to try something completely new',
        personality: 'bold-adventurer',
      },
      {
        text: 'Enjoy simple pleasures and comfort',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'Find clarity in less',
        personality: 'zen-minimalist',
      },
      {
        text: 'Master the details of what I love',
        personality: 'artisan-snob',
      },
    ],
  },
  {
    id: 2,
    text: 'Your ideal weekend involves...',
    answers: [
      {
        text: 'New experiences, spontaneous adventures',
        personality: 'bold-adventurer',
      },
      {
        text: 'Cozy time at home with familiar favorites',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'Quiet reflection and peace',
        personality: 'zen-minimalist',
      },
      {
        text: 'Learning about something you\'re passionate about',
        personality: 'artisan-snob',
      },
    ],
  },
  {
    id: 3,
    text: 'When faced with a problem, you typically...',
    answers: [
      {
        text: 'Jump in and tackle it head-on',
        personality: 'bold-adventurer',
      },
      {
        text: 'Look for the easiest, most comfortable solution',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'Step back and think deeply',
        personality: 'zen-minimalist',
      },
      {
        text: 'Research and find the perfect approach',
        personality: 'artisan-snob',
      },
    ],
  },
  {
    id: 4,
    text: 'What kind of person do others see you as?',
    answers: [
      {
        text: 'The adventurous one, always up for a challenge',
        personality: 'bold-adventurer',
      },
      {
        text: 'The warm, approachable one everyone likes',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'The thoughtful, calm presence',
        personality: 'zen-minimalist',
      },
      {
        text: 'The one who really knows their stuff',
        personality: 'artisan-snob',
      },
    ],
  },
  {
    id: 5,
    text: 'Your coffee order says something about you. What\'s true?',
    answers: [
      {
        text: 'I like intense flavors that wake me up',
        personality: 'bold-adventurer',
      },
      {
        text: 'I appreciate something sweet and indulgent',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'I prefer simple, pure, no-nonsense coffee',
        personality: 'zen-minimalist',
      },
      {
        text: 'I care about the origin, method, and quality',
        personality: 'artisan-snob',
      },
    ],
  },
  {
    id: 6,
    text: 'If you had an extra hour today, you\'d...',
    answers: [
      {
        text: 'Do something you\'ve never done before',
        personality: 'bold-adventurer',
      },
      {
        text: 'Relax and enjoy something small you love',
        personality: 'sweet-enthusiast',
      },
      {
        text: 'Spend it in quiet or meditation',
        personality: 'zen-minimalist',
      },
      {
        text: 'Deep dive into a hobby or interest',
        personality: 'artisan-snob',
      },
    ],
  },
];

export const PERSONALITY_PROFILES: Record<string, PersonalityProfile> = {
  'bold-adventurer': {
    id: 'bold-adventurer',
    name: 'Bold Adventurer',
    tagline: 'You live for intensity',
    coffee: 'Double Espresso',
    image: '/espresso.svg',
  },
  'sweet-enthusiast': {
    id: 'sweet-enthusiast',
    name: 'Sweet Enthusiast',
    tagline: "Life's too short for bitter",
    coffee: 'Caramel Latte',
    image: '/caramel-latte.svg',
  },
  'zen-minimalist': {
    id: 'zen-minimalist',
    name: 'Zen Minimalist',
    tagline: 'Simple. Clean. Perfect.',
    coffee: 'Black Coffee, Single Origin',
    image: '/black-coffee.svg',
  },
  'artisan-snob': {
    id: 'artisan-snob',
    name: 'Artisan Snob',
    tagline: 'You know what you like',
    coffee: 'Pour-Over, Single Origin',
    image: '/pour-over.svg',
  },
};
