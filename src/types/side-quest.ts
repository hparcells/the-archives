import { LucideIcon } from 'lucide-react';

export type SideQuestRarity = 'common' | 'rare' | 'legendary' | 'mythic';

export const SIDE_QUEST_RARITY_LABELS: Record<SideQuestRarity, string> = {
  common: 'Common',
  rare: 'Rare',
  legendary: 'Legendary',
  mythic: 'Mythic'
};

export type SideQuestCategory = 'adventure' | 'career' | 'gaming' | 'creative' | 'life';

export const SIDE_QUEST_CATEGORY_LABELS: Record<SideQuestCategory, string> = {
  adventure: 'Adventure',
  career: 'Career',
  gaming: 'Gaming',
  creative: 'Creative',
  life: 'Life'
};

export interface SideQuest {
  title: string;
  description: string;
  flavorText?: string;
  icon: LucideIcon;
  category: SideQuestCategory;
  rarity: SideQuestRarity;
  /** Completion month, formatted as `yyyy-MM`. Omit if not completed yet. */
  date?: string;
  /** For countable quests. Without a `date` or `progress`, a quest is locked. */
  progress?: { current: number; total: number };
}
