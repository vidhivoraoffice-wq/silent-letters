import { ArrowLeft } from 'lucide-react';
import { EmotionalWorld, WORLDS, Writing } from '../data/worlds';
import { WorldMedia } from '../components/WorldMedia';
import { LetterRow } from '../components/LetterRow';

interface WorldSanctuaryViewProps {
  worldId: string;
  onSelectWorld: (worldId: string) => void;
  onBackToWorlds: () => void;
  onOpenLetter: (world: EmotionalWorld, writing: Writing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function WorldSanctuaryView({
  worldId,
  onSelectWorld,
  onBackToWorlds,
  onOpenLetter,
  savedIds,
  onToggleSave,
}: WorldSanctuaryViewProps) {
  const world = WORLDS.find((w) => w.id === worldId) || WORLDS[0];

  return (
    <div className="flex flex-col">
      {/* Chapter Archway Hero */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-8 pt-8 pb-12 flex flex-col items-center text-center gap-5">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToWorlds}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Emotional Worlds</span>
          </button>

          <span className="text-xs font-bold tracking-[0.06em] text-light-secondary tabular-nums">
            Chapter {world.chapter} · {world.emotion}
          </span>
        </div>

        <div className="relative w-full max-w-lg h-64 md:h-80 rounded-t-full rounded-b-2xl overflow-hidden border border-light-outline-variant shadow-sm mt-2">
          <WorldMedia world={world} className="w-full h-full" />
        </div>

        <h1 className="font-display text-[36px] leading-[1.1] md:text-[54px] md:leading-[1.08] font-semibold tracking-[-0.015em] text-light-on-surface text-balance">
          {world.name}
        </h1>

        <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
          {world.description}
        </p>

        <p className="text-xs tracking-[0.04em] text-light-secondary">
          {world.atmosphere}
        </p>

        {/* Chapter Switcher */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 pt-3"
          role="group"
          aria-label="Switch emotional world chapter"
        >
          {WORLDS.map((item) => {
            const selected = item.id === world.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectWorld(item.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  selected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                <span className="tabular-nums opacity-75 mr-1">{item.chapter}</span>
                {item.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Chapter Writings List */}
      <section className="flex-1 w-full bg-light-surface-container-low border-t border-light-outline-variant/60 py-14">
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <h2 className="font-headline text-[28px] font-semibold text-light-on-surface">
              Letters in this chapter
            </h2>
            <span className="text-xs text-light-on-surface-variant tabular-nums">
              {world.writings.length}{' '}
              {world.writings.length === 1 ? 'letter' : 'letters & shayaris'}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {world.writings.map((writing) => (
              <LetterRow
                key={writing.id}
                world={world}
                writing={writing}
                isSaved={savedIds.includes(writing.id)}
                onToggleSave={onToggleSave}
                onUnseal={onOpenLetter}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
