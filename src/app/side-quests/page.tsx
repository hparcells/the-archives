'use client';

import { useState } from 'react';

import PageLayout from '@/components/PageLayout';
import SectionHeader from '@/components/SectionHeader';
import SideQuestItem from '@/components/SideQuestItem';
import SegmentedControl from '@/components/ui/SegmentedControl';

import { SIDE_QUEST_CATEGORY_LABELS } from '@/types/side-quest';

import { SIDE_QUESTS } from '@/data/side-quests';

import { getSideQuestState } from '@/util/side-quest';

const CATEGORY_OPTIONS = [
  { label: 'All', value: 'all' },
  ...Object.entries(SIDE_QUEST_CATEGORY_LABELS).map(([value, label]) => ({ label, value }))
];

const SECTIONS = [
  { title: 'In Progress', status: 'in-progress' },
  { title: 'Completed', status: 'completed' },
  { title: 'Locked', status: 'locked' }
];

function SideQuests() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleQuests = SIDE_QUESTS.filter(({ category }) => {
    return selectedCategory === 'all' || category === selectedCategory;
  })
    .map((item) => ({ item, state: getSideQuestState(item) }))
    .sort((a, b) => (b.state.date ?? '').localeCompare(a.state.date ?? ''));

  return (
    <PageLayout
      title='Side Quests'
      description="Life's achievements."
    >
      <SegmentedControl
        data={CATEGORY_OPTIONS}
        value={selectedCategory}
        onChange={setSelectedCategory}
      />
      {SECTIONS.map(({ title, status }) => {
        const quests = visibleQuests.filter(({ state }) => state.status === status);
        if (quests.length === 0) {
          return null;
        }

        return (
          <section key={title}>
            <SectionHeader
              leftText={title}
              rightText={String(quests.length)}
            />
            <ul className='list-none pl-0'>
              {quests.map(({ item, state }) => (
                <SideQuestItem
                  key={item.title}
                  item={item}
                  state={state}
                />
              ))}
            </ul>
          </section>
        );
      })}
      {visibleQuests.length === 0 && <p>No side quests found.</p>}
    </PageLayout>
  );
}

export default SideQuests;
