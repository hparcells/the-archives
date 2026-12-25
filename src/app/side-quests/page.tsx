'use client';

import { useState } from 'react';

import PageLayout from '@/components/PageLayout';
import SectionHeader from '@/components/SectionHeader';
import SideQuestItem from '@/components/SideQuestItem';
import SegmentedControl from '@/components/ui/SegmentedControl';

import { SIDE_QUEST_CATEGORY_LABELS, SideQuest } from '@/types/side-quest';

import { SIDE_QUESTS } from '@/data/side-quests';

const CATEGORY_OPTIONS = [
  { label: 'All', value: 'all' },
  ...Object.entries(SIDE_QUEST_CATEGORY_LABELS).map(([value, label]) => ({ label, value }))
];

const SECTIONS = [
  { title: 'Completed', filter: (q: SideQuest) => Boolean(q.date) },
  { title: 'In Progress', filter: (q: SideQuest) => !q.date && Boolean(q.progress) },
  { title: 'Locked', filter: (q: SideQuest) => !q.date && !q.progress }
];

function SideQuests() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleQuests = SIDE_QUESTS.filter(({ category }) => {
    return selectedCategory === 'all' || category === selectedCategory;
  }).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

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
      {SECTIONS.map(({ title, filter }) => {
        const quests = visibleQuests.filter(filter);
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
              {quests.map((item) => (
                <SideQuestItem
                  key={item.title}
                  item={item}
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
