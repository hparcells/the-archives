import { LucideIcon } from 'lucide-react';

export type SideQuestRarity = 'common' | 'rare' | 'legendary' | 'mythic';

export const SIDE_QUEST_RARITY_LABELS: Record<SideQuestRarity, string> = {
  common: 'Common',
  rare: 'Rare',
  legendary: 'Legendary',
  mythic: 'Mythic'
};

export type SideQuestCategory = 'adventure' | 'career' | 'gaming' | 'creative-and-skills';

export const SIDE_QUEST_CATEGORY_LABELS: Record<SideQuestCategory, string> = {
  adventure: 'Adventure',
  career: 'Career',
  gaming: 'Gaming',
  'creative-and-skills': 'Creative and Skills'
};

interface SideQuestBase {
  title: string;
  flavorText?: string;
  icon: LucideIcon;
  category: SideQuestCategory;
}

export interface StandardSideQuest extends SideQuestBase {
  description: string;
  rarity: SideQuestRarity;
  /** Completion month, formatted as `yyyy-MM`. Omit if not completed yet. */
  date?: string;
  progress?: { current: number; total: number };
  tiers?: never;
}

export interface SideQuestTier {
  label: string;
  description: string;
  rarity: SideQuestRarity;
  date?: string;
}

export interface TieredSideQuest extends SideQuestBase {
  tiers: SideQuestTier[];
}

export type SideQuest = StandardSideQuest | TieredSideQuest;
