import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EmotionalWorld, MoodGroup, WORLDS, Writing } from '../data/worlds';
import { WorldMedia } from '../components/WorldMedia';

interface EmotionalWorldsViewProps {
  onEnterChapter: (worldId: string) => void;
  onOpenLetter: (world: EmotionalWorld, writing: Writing) => void;
}

type MoodFilter = 'all' | MoodGroup;

const MOOD_FILTERS: { id: MoodFilter; label: string }[] = [
  { id: 'all', label: 'All Realms (7)' },
  { id: 'warmth', label: 'Love & Warmth' },
  { id: 'reflection', label: 'Nostalgia & Night' },
  { id: 'growth', label: 'Healing & Courage' },
];

export function EmotionalWorldsView({
  onEnterChapter,
  onOpenLetter,
}: EmotionalWorldsViewProps) {
  const [activeMood, setActiveMood] = useState<MoodFilter>('all');

  const filteredWorlds =
    activeMood === 'all'
      ? WORLDS
      : WORLDS.filter((w) => w.moodGroup === activeMood);

  return (
    <div className="flex flex-col">
      {/* Intro Header */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-8 pt-12 pb-12 flex flex-col items-center text-center gap-4">
        <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
          The Emotional Universe
        </span>

        <h1 className="font-display text-[36px] leading-[1.1] md:text-[54px] md:leading-[1.08] font-semibold tracking-[-0.015em] text-light-on-surface text-balance max-w-3xl">
          Seven chapters of the human heart
        </h1>

        <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
          Every emotion carries its own sky, pace, and memory. Wander through all seven living worlds or filter by the kind of stillness you need tonight.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-2 pt-3"
          role="group"
          aria-label="Filter emotional worlds by mood"
        >
          {MOOD_FILTERS.map((filter) => {
            const selected = activeMood === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveMood(filter.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  selected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Alternating Zig-Zag Atlas */}
      <section className="w-full max-w-6xl mx-auto px-4 md:px-8 pb-16">
        <div className="flex flex-col gap-8">
          {filteredWorlds.map((world, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={world.id}
                className="rounded-2xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 md:grid-cols-12 items-stretch"
              >
                <div
                  className={`md:col-span-5 min-h-[250px] md:min-h-[310px] ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <WorldMedia world={world} className="w-full h-full" />
                </div>

                <div
                  className={`md:col-span-7 p-6 md:p-10 flex flex-col justify-center gap-4 ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
                    <span className="font-bold text-light-primary">{world.emotion}</span>
                    <span className="tabular-nums">
                      Chapter {world.chapter} · {world.writings.length} writings
                    </span>
                  </div>

                  <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] font-semibold text-light-on-surface">
                    {world.name}
                  </h2>

                  <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant max-w-xl">
                    {world.description}
                  </p>

                  <p className="text-xs tracking-[0.04em] text-light-secondary">
                    {world.atmosphere}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onEnterChapter(world.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-bold hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <span>Enter chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (world.writings[0]) {
                          onOpenLetter(world, world.writings[0]);
                        }
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant text-xs font-bold hover:bg-light-surface-container-high active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <span>Unseal a letter</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
