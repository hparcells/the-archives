import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Side Quests' };

function SideQuestsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

export default SideQuestsLayout;
