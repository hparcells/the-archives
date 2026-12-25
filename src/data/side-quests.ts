import {
  Box,
  Briefcase,
  Eclipse,
  Globe,
  GraduationCap,
  HandCoins,
  KeyRound,
  Pencil,
  PlaneTakeoff,
  Rocket,
  Rotate3D,
  Shirt,
  Sparkles,
  Swords,
  Terminal,
  TriangleAlert,
  Trophy
} from 'lucide-react';

import { SideQuest } from '@/types/side-quest';

const ADVENTURE_SIDE_QUESTS: SideQuest[] = [
  {
    title: 'Globe Trotter',
    description: 'Visit 10 countries.',
    icon: Globe,
    category: 'adventure',
    rarity: 'legendary',
    progress: { current: 3, total: 10 },
    flavorText: 'Only 11% of Americans have done this.'
  },
  {
    title: 'State Collector',
    description: 'Visit 50 states.',
    icon: Globe,
    category: 'adventure',
    rarity: 'mythic',
    progress: { current: 9, total: 50 },
    flavorText: 'Fewer than 2% of Americans have done this.'
  },
  {
    title: 'Who Turned off the Sun?',
    description: 'Witness a total solar eclipse.',
    icon: Eclipse,
    category: 'adventure',
    rarity: 'legendary',
    date: '2024-04'
  },
  {
    title: 'RGB Lighting',
    description: 'See the northern lights.',
    icon: Sparkles,
    category: 'adventure',
    rarity: 'rare'
  }
];

const CAREER_SIDE_QUESTS: SideQuest[] = [
  {
    title: 'Hello World',
    description: 'Write your first line of code.',
    icon: Terminal,
    category: 'career',
    rarity: 'common',
    date: '2015-11'
  },
  {
    title: 'Crunch Time',
    description: 'Compete in a hackathon.',
    icon: Terminal,
    category: 'career',
    rarity: 'common',
    date: '2020-06'
  },
  {
    title: 'Contract Accepted',
    description: 'Get paid for freelance work.',
    icon: HandCoins,
    category: 'career',
    rarity: 'rare',
    date: '2023-09'
  },
  {
    title: 'Early Access',
    description: 'Land your first internship.',
    icon: KeyRound,
    category: 'career',
    rarity: 'rare',
    date: '2024-05'
  },
  {
    title: 'Works on My Machine',
    description: 'Take down production.',
    icon: TriangleAlert,
    category: 'career',
    rarity: 'common',
    date: '2024-08'
  },
  {
    title: 'Tutorial Complete',
    icon: GraduationCap,
    category: 'career',
    tiers: [
      {
        label: 'High School',
        description: 'Graduate from high school.',
        rarity: 'common',
        date: '2022-06'
      },
      {
        label: 'College',
        description: 'Graduate from college.',
        rarity: 'rare',
        date: '2026-05'
      }
    ]
  },
  {
    title: 'Main Quest Accepted',
    description: 'Land your first full-time developer job.',
    icon: Briefcase,
    category: 'career',
    rarity: 'legendary'
  },
  {
    title: 'Credits Roll',
    description: 'Retire.',
    icon: Briefcase,
    category: 'career',
    rarity: 'mythic'
  }
];

const GAMING_SIDE_QUESTS: SideQuest[] = [
  {
    title: 'A New Challenger Approaches',
    description: 'Participate in your first video game tournament.',
    icon: Swords,
    category: 'gaming',
    rarity: 'common',
    date: '2024-06'
  },
  {
    title: 'GG EZ',
    description: 'Win a video game tournament.',
    icon: Trophy,
    category: 'gaming',
    rarity: 'legendary'
  },
  {
    title: 'Gotta Go Fast',
    description: 'Submit a speedrunning entry to a leaderboard.',
    icon: Trophy,
    category: 'gaming',
    rarity: 'common',
    date: '2019-12'
  }
];

const CREATIVE_AND_SKILLS_SIDE_QUESTS: SideQuest[] = [
  {
    title: 'Artist',
    description: 'Learn to draw.',
    icon: Pencil,
    category: 'creative-and-skills',
    rarity: 'common',
    date: '2024-11'
  },
  {
    title: 'New Skin Unlocked',
    description: 'Cosplay at a convention.',
    icon: Shirt,
    category: 'creative-and-skills',
    rarity: 'rare'
  },
  {
    title: 'Cuber',
    icon: Box,
    category: 'creative-and-skills',
    tiers: [
      {
        label: '60s',
        description: "Solve a Rubik's Cube in under a minute.",
        rarity: 'common',
        date: '2016-06'
      },
      {
        label: '30s',
        description: "Solve a Rubik's Cube in under 30 seconds.",
        rarity: 'rare'
      },
      {
        label: '20s',
        description: "Solve a Rubik's Cube in under 20 seconds.",
        rarity: 'legendary'
      }
    ]
  },
  {
    title: 'Kickflip%',
    description: 'Land a kickflip.',
    icon: Rotate3D,
    category: 'creative-and-skills',
    rarity: 'rare'
  }
];

export const MYTHIC_SIDE_QUESTS: SideQuest[] = [
  {
    title: 'Out of Bounds',
    description: 'Go to space.',
    icon: Rocket,
    category: 'adventure',
    rarity: 'mythic'
  },
  {
    title: 'Pilot Episode',
    description: 'Fly a plane.',
    icon: PlaneTakeoff,
    category: 'adventure',
    rarity: 'mythic'
  }
];

export const SIDE_QUESTS: SideQuest[] = [
  ...ADVENTURE_SIDE_QUESTS,
  ...CAREER_SIDE_QUESTS,
  ...GAMING_SIDE_QUESTS,
  ...CREATIVE_AND_SKILLS_SIDE_QUESTS,
  ...MYTHIC_SIDE_QUESTS
];
