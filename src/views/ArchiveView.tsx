import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_ENTRIES, EmotionalWorld, WORLDS, Writing } from '../data/worlds';
import { LetterRow } from '../components/LetterRow';

interface ArchiveViewProps {
  onOpenLetter: (world: EmotionalWorld, writing: Writing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

type ArchiveFormat = 'all' | 'hindi' | 'english' | 'saved';

export function ArchiveView({
  onOpenLetter,
  savedIds,
  onToggleSave,
}: ArchiveViewProps) {
  const [format, setFormat] = useState<ArchiveFormat>('all');
  const [worldFilter, setWorldFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ENTRIES.filter(({ world, writing }) => {
      if (format === 'saved' && !savedIds.includes(writing.id)) return false;
      if ((format === 'hindi' || format === 'english') && writing.type !== format) {
        return false;
      }
      if (worldFilter !== 'all' && world.id !== worldFilter) return false;
      if (q) {
        const haystack = [
          writing.title,
          writing.excerpt,
          writing.primaryText,
          writing.secondaryText,
          writing.reflection,
          world.name,
          world.emotion,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [format, worldFilter, searchQuery, savedIds]);

  const clearFilters = () => {
    setFormat('all');
    setWorldFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Archive Header & Filters */}
      <section className="w-full max-w-4xl mx-auto px-4 md:px-8 pt-12 pb-10 flex flex-col items-center text-center gap-4">
        <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
          The Literary Archive
        </span>

        <h1 className="font-display text-[36px] leading-[1.1] md:text-[54px] md:leading-[1.08] font-semibold tracking-[-0.015em] text-light-on-surface text-balance">
          Letters, Poetry &amp; Hindi Shayari
        </h1>

        <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
          Browse every handwritten-style letter, English poem, and Hindi shayari across the seven emotional worlds—or search by the feeling on your mind.
        </p>

        {/* Search + Filter Controls */}
        <div className="w-full flex flex-col gap-4 pt-3">
          <div className="relative w-full max-w-xl mx-auto">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, emotion, or line..."
              aria-label="Search letters and shayari"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-[15px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter by format"
          >
            {(
              [
                { id: 'all', label: 'All Writings' },
                { id: 'hindi', label: 'Hindi Shayari' },
                { id: 'english', label: 'English Poetry' },
                { id: 'saved', label: `Saved (${savedIds.length})` },
              ] as const
            ).map((item) => {
              const selected = format === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFormat(item.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter by emotional world"
          >
            <button
              type="button"
              onClick={() => setWorldFilter('all')}
              aria-pressed={worldFilter === 'all'}
              className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap ${
                worldFilter === 'all'
                  ? 'bg-light-secondary text-light-on-secondary font-bold'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
              }`}
            >
              All Worlds
            </button>
            {WORLDS.map((w) => {
              const selected = worldFilter === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWorldFilter(w.id)}
                  aria-pressed={selected}
                  className={`px-3.5 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-light-secondary text-light-on-secondary font-bold'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {w.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reading List */}
      <section className="flex-1 w-full bg-light-surface-container-low border-t border-light-outline-variant/60 py-10">
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs">
            <span className="text-light-on-surface-variant tabular-nums">
              {filteredEntries.length}{' '}
              {filteredEntries.length === 1 ? 'letter' : 'letters & shayaris'}
            </span>
            <span className="text-light-secondary">
              Select any envelope to unseal
            </span>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="p-10 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-2">
              <p className="font-headline text-[24px] font-semibold text-light-on-surface">
                {format === 'saved'
                  ? 'No saved letters yet'
                  : 'No letters matched that search'}
              </p>
              <p className="text-sm text-light-on-surface-variant max-w-md mb-3">
                {format === 'saved'
                  ? 'Bookmark any poem or shayari while exploring the worlds to keep it close here.'
                  : 'Try clearing your search or choosing another emotional world above.'}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary text-xs font-bold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredEntries.map(({ world, writing }) => (
                <LetterRow
                  key={writing.id}
                  world={world}
                  writing={writing}
                  showWorldName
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
