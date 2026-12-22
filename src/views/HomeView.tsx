import { useState } from 'react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import {
  EmotionalWorld,
  HERO_PORTAL_IMAGE,
  SEALED_ENVELOPE_IMAGE,
  WORLDS,
  Writing,
} from '../data/worlds';
import { SafeArtworkImage, WorldMedia } from '../components/WorldMedia';
import { LetterRow } from '../components/LetterRow';

interface HomeViewProps {
  activeWorldId: string;
  onSelectWorld: (worldId: string) => void;
  onEnterChapter: (worldId: string) => void;
  onOpenLetter: (world: EmotionalWorld, writing: Writing) => void;
  onDrawSurprise: () => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

type FormatFilter = 'all' | 'hindi' | 'english';

export function HomeView({
  activeWorldId,
  onSelectWorld,
  onEnterChapter,
  onOpenLetter,
  onDrawSurprise,
  savedIds,
  onToggleSave,
}: HomeViewProps) {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');

  const activeWorld = WORLDS.find((w) => w.id === activeWorldId) || WORLDS[0];
  const filteredWritings =
    formatFilter === 'all'
      ? activeWorld.writings
      : activeWorld.writings.filter((item) => item.type === formatFilter);

  const handleRealmPick = (worldId: string) => {
    onSelectWorld(worldId);
    const sanctuaryEl = document.getElementById('sanctuary');
    if (sanctuaryEl) {
      sanctuaryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Centered Symmetrical Archway Hero */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-8 pt-10 pb-16 flex flex-col items-center text-center gap-6">
        <div className="relative w-full max-w-[390px] h-[300px] md:h-[360px] rounded-t-full rounded-b-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-sm">
          <SafeArtworkImage
            src={HERO_PORTAL_IMAGE}
            alt="Floating cherry blossom islands above pastel twilight clouds and crescent moon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
          <p className="absolute bottom-4 inset-x-4 text-xs tracking-[0.14em] text-[#FCF9EF] font-bold">
            A poetry &amp; shayari universe
          </p>
        </div>

        <h1 className="font-display text-[36px] leading-[1.1] md:text-[54px] md:leading-[1.08] font-semibold tracking-[-0.015em] text-light-on-surface text-balance max-w-3xl">
          Where emotions become stories, and silence finds its voice.
        </h1>

        <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
          Step into seven living worlds of English poetry, Hindi shayaris, and handwritten letters—crafted for every feeling you have carried quietly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="#worlds"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-bold hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Explore the seven worlds</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onDrawSurprise}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant text-sm font-bold hover:bg-light-surface-container-high active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Unseal a letter</span>
          </button>
        </div>

        {/* Emotional Realms Selector Bar */}
        <div className="w-full pt-7 mt-2 border-t border-light-outline-variant/60 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2.5 text-sm text-light-on-surface-variant">
            <span className="font-headline text-[22px] font-semibold text-light-on-surface">
              Emotional Realms
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-xs tracking-[0.06em]">Select a mood</span>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Select an emotional realm"
          >
            {WORLDS.map((world) => {
              const isActive = world.id === activeWorldId;
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => handleRealmPick(world.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant/80 hover:bg-light-surface-container-high'
                  }`}
                >
                  <span className="opacity-75 tabular-nums">{world.chapter}</span>
                  <span>{world.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unspoken Mailbox Ribbon */}
      <section className="w-full bg-light-surface-container-low border-y border-light-outline-variant/60 py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest float-slow shadow-sm">
              <SafeArtworkImage
                src={SEALED_ENVELOPE_IMAGE}
                alt="Soft blush pink envelope sealed with a dusty rose wax seal and pressed wildflowers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col items-start gap-4">
            <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
              The Unspoken Mailbox
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] leading-[1.12] font-semibold text-light-on-surface text-balance">
              Not sure what you are feeling tonight?
            </h2>
            <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
              Let fate choose a sealed envelope for you. Open a random Hindi shayari or English poem written for a moment just like this.
            </p>
            <button
              type="button"
              onClick={onDrawSurprise}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-bold hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Draw a surprise letter</span>
            </button>
          </div>
        </div>
      </section>

      {/* Alternating Zig-Zag Story Rows for the 7 Worlds */}
      <section id="worlds" className="w-full max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
            The Emotional Universe
          </span>
          <h2 className="font-headline text-[32px] md:text-[42px] leading-[1.12] font-semibold text-light-on-surface text-balance">
            Seven chapters of the human heart
          </h2>
          <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
            Each world carries its own sky, atmosphere, and collection of letters. Choose the feeling that called you here today.
          </p>
        </div>

        <div className="flex flex-col gap-7">
          {WORLDS.map((world, idx) => {
            const isEven = idx % 2 === 0;
            const isActive = world.id === activeWorldId;
            return (
              <article
                key={world.id}
                onClick={() => handleRealmPick(world.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleRealmPick(world.id);
                  }
                }}
                className={`group rounded-2xl overflow-hidden bg-light-surface-container-lowest border transition-all cursor-pointer grid grid-cols-1 md:grid-cols-12 items-stretch ${
                  isActive
                    ? 'border-light-primary ring-2 ring-light-primary/20'
                    : 'border-light-outline-variant/90 hover:border-light-primary/60'
                }`}
              >
                <div
                  className={`md:col-span-5 min-h-[240px] md:min-h-[270px] ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <WorldMedia
                    world={world}
                    className="w-full h-full"
                    imageClassName="group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                <div
                  className={`md:col-span-7 p-6 md:p-9 flex flex-col justify-center gap-3 ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-light-on-surface-variant">
                    <span className="font-bold text-light-secondary">
                      {world.emotion}
                    </span>
                    <span className="tabular-nums">
                      Chapter {world.chapter} · {world.writings.length} writings
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline text-[28px] md:text-[32px] font-semibold text-light-on-surface leading-tight">
                      {world.name}
                    </h3>
                    <ArrowRight
                      className="w-5 h-5 text-light-primary shrink-0 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant max-w-xl">
                    {world.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnterChapter(world.id);
                      }}
                      className="text-xs font-bold text-light-primary underline underline-offset-4 hover:text-light-secondary transition-colors cursor-pointer"
                    >
                      Open chapter sanctuary
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Wide Single-Column Literary Reading List (Sanctuary Preview) */}
      <section
        id="sanctuary"
        className="w-full bg-light-surface-container-low border-t border-light-outline-variant/60 py-16 scroll-mt-16"
      >
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-4 pb-8 mb-8 border-b border-light-outline-variant/60">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-light-on-surface-variant">
              <span className="font-bold text-light-secondary tabular-nums">
                Chapter {activeWorld.chapter} · {activeWorld.emotion}
              </span>
              <span className="tabular-nums">
                {filteredWritings.length}{' '}
                {filteredWritings.length === 1 ? 'letter' : 'letters & shayaris'}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-[32px] md:text-[42px] leading-[1.12] font-semibold text-light-on-surface">
                {activeWorld.name}
              </h2>
              <button
                type="button"
                onClick={() => onEnterChapter(activeWorld.id)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
              >
                <span>Open full chapter</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
              {activeWorld.description}
            </p>

            <div
              className="flex flex-wrap items-center gap-2 pt-1"
              role="group"
              aria-label="Filter writings by format"
            >
              {(
                [
                  { id: 'all', label: 'All Writings' },
                  { id: 'hindi', label: 'Hindi Shayari' },
                  { id: 'english', label: 'English Poetry' },
                ] as const
              ).map((chip) => {
                const isActive = formatFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFormatFilter(chip.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredWritings.length === 0 ? (
            <div className="p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant text-center">
              <p className="font-headline text-[22px] font-semibold text-light-on-surface mb-1">
                No writings in this format yet
              </p>
              <p className="text-sm text-light-on-surface-variant mb-4">
                Try switching back to All Writings to read every letter in {activeWorld.name}.
              </p>
              <button
                type="button"
                onClick={() => setFormatFilter('all')}
                className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary text-xs font-bold cursor-pointer"
              >
                Show all writings
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredWritings.map((writing) => (
                <LetterRow
                  key={writing.id}
                  world={activeWorld}
                  writing={writing}
                  isSaved={savedIds.includes(writing.id)}
                  onToggleSave={onToggleSave}
                  onUnseal={onOpenLetter}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
