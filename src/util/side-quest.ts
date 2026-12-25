import { SideQuest, SideQuestRarity, TieredSideQuest } from '@/types/side-quest';

const TIER_NUMERALS = ['I', 'II', 'III', 'IV', 'V'];

export interface SideQuestState {
  status: 'completed' | 'in-progress' | 'locked';
  title: string;
  description: string;
  rarity: SideQuestRarity;
  date?: string;
  progress?: { current: number; total: number };
}

function getTieredState({ title, tiers }: TieredSideQuest): SideQuestState {
  const highestIndex = tiers.findLastIndex((tier) => tier.date);
  const { description, rarity, date } = tiers[Math.max(highestIndex, 0)];

  if (!date) {
    return { status: 'locked', title, description, rarity };
  }
  return {
    status: 'completed',
    title: `${title} ${TIER_NUMERALS[highestIndex]}`,
    description,
    rarity,
    date
  };
}

export function getSideQuestState(quest: SideQuest): SideQuestState {
  if (quest.tiers) {
    return getTieredState(quest);
  }

  const { title, description, rarity, date, progress } = quest;
  const shared = { title, description, rarity };
  if (date) {
    return { ...shared, status: 'completed', date };
  }
  if (progress) {
    return { ...shared, status: 'in-progress', progress };
  }
  return { ...shared, status: 'locked' };
}
