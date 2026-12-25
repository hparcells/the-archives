import { format, parseISO } from 'date-fns';

import { SIDE_QUEST_RARITY_LABELS, SideQuest, SideQuestRarity } from '@/types/side-quest';

const RARITY_STYLES: Record<
  SideQuestRarity,
  { edge: string; icon: string; label: string; bar: string }
> = {
  common: {
    edge: 'border-l-stone-600',
    icon: 'border-stone-600 bg-stone-500/10 text-stone-400',
    label: 'text-stone-400',
    bar: 'bg-stone-400'
  },
  rare: {
    edge: 'border-l-sky-600',
    icon: 'border-sky-600 bg-sky-500/10 text-sky-400',
    label: 'text-sky-400',
    bar: 'bg-sky-600'
  },
  legendary: {
    edge: 'border-l-yellow-500',
    icon: 'border-yellow-500 bg-yellow-500/10 text-yellow-500',
    label: 'text-yellow-500',
    bar: 'bg-yellow-500'
  },
  mythic: {
    edge: 'border-l-red-600',
    icon: 'border-red-600 bg-red-500/10 text-red-500',
    label: 'text-red-500',
    bar: 'bg-red-600'
  }
};

const LOCKED_STYLES = {
  edge: 'border-l-stone-800',
  icon: 'border-stone-800 text-stone-600',
  label: 'text-stone-500'
};

function QuestProgressBar({ item }: { item: SideQuest }) {
  if (!item.progress) {
    return null;
  }
  const { current, total } = item.progress;

  return (
    <div
      className='h-1 mt-3 max-w-sm rounded-full bg-stone-800 overflow-hidden'
      role='progressbar'
      aria-label={`${item.title} progress`}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className={`h-full ${RARITY_STYLES[item.rarity].bar}`}
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
  );
}

function QuestStatus({ item: { date, progress } }: { item: SideQuest }) {
  if (date) {
    return <time dateTime={date}>{format(parseISO(date), 'MMM yyyy')}</time>;
  }
  if (progress) {
    return `${progress.current} / ${progress.total}`;
  }
  return 'Locked';
}

function SideQuestItem({ item }: { item: SideQuest }) {
  const { title, description, flavorText, icon: Icon, rarity, date, progress } = item;
  const isLocked = !date && !progress;
  const styles = isLocked ? LOCKED_STYLES : RARITY_STYLES[rarity];

  return (
    <li
      className={`flex items-start gap-4 border-b border-b-stone-900 border-l-2 py-4 px-4 hover:bg-stone-900/30 transition-colors duration-200 ${styles.edge}`}
    >
      <div
        className={`flex items-center justify-center shrink-0 size-14 rounded-sm border ${styles.icon}`}
      >
        <Icon
          size={24}
          strokeWidth={1.5}
          aria-hidden
        />
      </div>
      <div className='flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4 grow min-w-0'>
        <div className='grow min-w-0'>
          <h3 className={`font-semibold ${isLocked ? 'text-stone-500' : 'text-stone-200'}`}>
            {title}
          </h3>
          <p className={`text-sm ${isLocked ? 'text-stone-500' : ''}`}>{description}</p>
          {flavorText && <p className='text-sm text-stone-500 italic mt-1'>{flavorText}</p>}
          {!date && progress && <QuestProgressBar item={item} />}
        </div>
        <div className='flex sm:flex-col sm:items-end gap-3 sm:gap-1 shrink-0'>
          <p className={`mono text-xs ${styles.label}`}>{SIDE_QUEST_RARITY_LABELS[rarity]}</p>
          <p className='mono text-xs text-stone-500'>
            <QuestStatus item={item} />
          </p>
        </div>
      </div>
    </li>
  );
}

export default SideQuestItem;
