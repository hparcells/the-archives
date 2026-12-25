import { format, parseISO } from 'date-fns';

import {
  SIDE_QUEST_RARITY_LABELS,
  SideQuest,
  SideQuestRarity,
  SideQuestTier
} from '@/types/side-quest';

import { SideQuestState } from '@/util/side-quest';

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

function QuestDate({ date }: { date: string }) {
  return <time dateTime={date}>{format(parseISO(date), 'MMM yyyy')}</time>;
}

function QuestProgressBar({ state }: { state: SideQuestState }) {
  if (!state.progress) {
    return null;
  }
  const { current, total } = state.progress;

  return (
    <div
      className='h-1 mt-3 max-w-sm rounded-full bg-stone-800 overflow-hidden'
      role='progressbar'
      aria-label={`${state.title} progress`}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className={`h-full ${RARITY_STYLES[state.rarity].bar}`}
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
  );
}

function QuestTiers({ tiers }: { tiers: SideQuestTier[] }) {
  return (
    <ol className='flex gap-2 mt-3 max-w-sm list-none pl-0'>
      {tiers.map(({ label, rarity, date }) => (
        <li
          key={label}
          className='flex-1 min-w-0'
        >
          <div
            className={`h-1 mb-2 rounded-full ${date ? RARITY_STYLES[rarity].bar : 'bg-stone-800'}`}
          />
          <p className={`mono text-xs ${date ? RARITY_STYLES[rarity].label : 'text-stone-500'}`}>
            {label}
          </p>
          <p className='mono text-2xs text-stone-500'>
            {date ? <QuestDate date={date} /> : 'Locked'}
          </p>
        </li>
      ))}
    </ol>
  );
}

function QuestStatus({ state: { date, progress } }: { state: SideQuestState }) {
  if (date) {
    return <QuestDate date={date} />;
  }
  if (progress) {
    return `${progress.current} / ${progress.total}`;
  }
  return 'Locked';
}

function SideQuestItem({ item, state }: { item: SideQuest; state: SideQuestState }) {
  const { flavorText, icon: Icon, tiers } = item;
  const { title, description, rarity } = state;
  const isLocked = state.status === 'locked';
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
          {tiers ? <QuestTiers tiers={tiers} /> : <QuestProgressBar state={state} />}
        </div>
        <div className='flex sm:flex-col sm:items-end gap-3 sm:gap-1 shrink-0'>
          <p className={`mono text-xs ${styles.label}`}>{SIDE_QUEST_RARITY_LABELS[rarity]}</p>
          <p className='mono text-xs text-stone-500'>
            <QuestStatus state={state} />
          </p>
        </div>
      </div>
    </li>
  );
}

export default SideQuestItem;
