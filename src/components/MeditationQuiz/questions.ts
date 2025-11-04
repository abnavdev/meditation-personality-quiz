export type PersonalityKey = 'quiet' | 'action' | 'imaginative' | 'social';

export interface QuestionOption {
  text: string;
  personalityType: PersonalityKey;
  icon?: string; // filename in /src/assets/icons/
}

export interface Question {
  id: number;
  text: string;
  options: QuestionOption[];
}

export const personalityLabels: Record<PersonalityKey, string> = {
  quiet: 'Quiet Observer',
  action: 'Action Driver',
  imaginative: 'Imaginative Dreamer',
  social: 'Social Connector',
};

export const personalityDescriptions: Record<PersonalityKey, string> = {
  quiet:
    'You find calm in stillness and recharge through solitude. Meditation styles with gentle breathwork and mindful observation suit you well.',
  action:
    'You thrive with momentum. Active meditations, walking mindfulness, and guided practices that keep you engaged are a great fit.',
  imaginative:
    'Your mind loves to wander and create. Visualization, mantra, and creative guided imagery will feel natural and inspiring.',
  social:
    'Connection energizes you. Group meditations, shared reflections, and practices that build community will resonate most.',
};

export interface PersonalityResult {
  key: PersonalityKey;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  image: string; // filename in /src/assets/
  traits: string[];
  recommendations: {
    practices: string[];
    tips: string[];
  };
}

export const personalityResults: Record<PersonalityKey, PersonalityResult> = {
  quiet: {
    key: 'quiet',
    emoji: '🌿',
    title: 'The Quiet Observer',
    subtitle: 'You find peace in stillness',
    description: 'You are naturally introspective and find deep calm in silence. Your superpower is self-awareness, and you recharge best when you can step back, breathe, and observe the world around you without judgment.',
    image: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/quiet_d59js1.png',
    traits: ['Observant', 'Thoughtful', 'Self-aware', 'Calm'],
    recommendations: {
      practices: [
        'Guided breath timer with calm visuals',
        'Mindful breathing exercises',
        'Silent meditation sessions',
        'Body scan meditations'
      ],
      tips: [
        'Create a peaceful, minimal meditation space',
        'Practice in the morning for clarity',
        'Start with just 5 minutes of silence',
        'Focus on breath counting techniques'
      ]
    }
  },
  action: {
    key: 'action',
    emoji: '🔥',
    title: 'The Action Driver',
    subtitle: 'You thrive with momentum',
    description: 'You are energetic and action-oriented. You channel stress into movement and find balance through physical activity. Your superpower is endless stamina, and you excel at making things happen.',
    image: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/action_zh0hze.png',
    traits: ['Energetic', 'Action-oriented', 'Organized', 'Dynamic'],
    recommendations: {
      practices: [
        'Walking meditation',
        'Step counter & stretch reminders',
        'Active yoga flows',
        'Movement-based mindfulness'
      ],
      tips: [
        'Practice outdoors when possible',
        'Combine meditation with physical activity',
        'Use short, energizing sessions',
        'Set reminders for stretch breaks'
      ]
    }
  },
  imaginative: {
    key: 'imaginative',
    emoji: '💫',
    title: 'The Imaginative Dreamer',
    subtitle: 'Your mind creates and inspires',
    description: 'You have a rich inner world and love to explore through creativity and imagination. Your superpower is limitless imagination, and you find inspiration in visualization, music, and storytelling.',
    image: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/imagine_xtihgq.jpg',
    traits: ['Creative', 'Imaginative', 'Artistic', 'Inspiring'],
    recommendations: {
      practices: [
        'Visualization meditations',
        'Guided imagery journeys',
        'Sound bath experiences',
        'Creative journaling'
      ],
      tips: [
        'Use soothing sounds and music',
        'Practice in a cozy, creative space',
        'Try story-based guided meditations',
        'Combine meditation with art or writing'
      ]
    }
  },
  social: {
    key: 'social',
    emoji: '💬',
    title: 'The Social Connector',
    subtitle: 'Connection energizes you',
    description: 'You thrive in community and find meaning through connection. Your superpower is radiating kindness, and you naturally bring people together and make everyone feel included.',
    image: 'https://res.cloudinary.com/dsilwpucr/image/upload/v1762252894/social_imnand.png',
    traits: ['Outgoing', 'Caring', 'Compassionate', 'Inclusive'],
    recommendations: {
      practices: [
        'Group meditation circles',
        'Loving-kindness meditation',
        'Partner breathing exercises',
        'Community mindfulness sessions'
      ],
      tips: [
        'Join meditation groups or classes',
        'Practice compassion meditations',
        'Share your practice with friends',
        'Use apps with social features'
      ]
    }
  }
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'When you finally get free time, what do you do first?',
    options: [
      { text: 'Sit quietly and unwind', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Do something physical (walk, stretch, clean)', personalityType: 'action', icon: 'action.svg' },
      { text: 'Play music, read, or imagine something fun', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Call/message someone', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 2,
    text: 'What kind of environment makes you feel at peace?',
    options: [
      { text: 'A calm, silent space', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Outdoors, moving or active', personalityType: 'action', icon: 'action.svg' },
      { text: 'Somewhere cozy and creative', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Surrounded by good company', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 3,
    text: 'How do you typically handle stress?',
    options: [
      { text: 'Step back, breathe deeply', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Channel it into movement or activity', personalityType: 'action', icon: 'action.svg' },
      { text: 'Escape into music, daydreams, or journaling', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Talk it out with someone', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 4,
    text: 'Which type of practice excites you more?',
    options: [
      { text: 'A guided breath timer with calm visuals', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'A step counter or stretch reminder', personalityType: 'action', icon: 'action.svg' },
      { text: 'A library of soothing sounds and stories', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'A live group meditation circle', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 5,
    text: 'Your friends would describe you as…',
    options: [
      { text: 'Observant, thoughtful', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Energetic, action-oriented', personalityType: 'action', icon: 'action.svg' },
      { text: 'Imaginative, artistic', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Outgoing, caring', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 6,
    text: 'What do you value most in meditation?',
    options: [
      { text: 'Self-awareness and calm', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Energy release and balance', personalityType: 'action', icon: 'action.svg' },
      { text: 'Inspiration and creativity', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Compassion and connection', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 7,
    text: 'If you had to pick a "superpower," which one would it be?',
    options: [
      { text: 'Deep inner calm', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'Endless stamina', personalityType: 'action', icon: 'action.svg' },
      { text: 'Limitless imagination', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'Radiating kindness', personalityType: 'social', icon: 'social.svg' },
    ],
  },
  {
    id: 8,
    text: "You're on a group trip, what role do you naturally take?",
    options: [
      { text: 'The observer, soaking in the scenery', personalityType: 'quiet', icon: 'quiet.svg' },
      { text: 'The organizer, making things happen', personalityType: 'action', icon: 'action.svg' },
      { text: 'The storyteller, adding creative fun', personalityType: 'imaginative', icon: 'imaginative.svg' },
      { text: 'The connector, making sure everyone feels included', personalityType: 'social', icon: 'social.svg' },
    ],
  },
];
