import { Bookmark } from 'lucide-react';
import { EmotionalWorld, Writing } from '../data/worlds';

interface LetterRowProps {
  world: EmotionalWorld;
  writing: Writing;
  showWorldName?: boolean;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onUnseal: (world: EmotionalWorld, writing: Writing) => void;
}

export function LetterRow({
  world,
  writing,
  showWorldName = false,
  isSaved,
  onToggleSave,
  onUnseal,
}: LetterRowProps) {
  const letterNumber = writing.postmark.split('·')[0].trim();

  return (
    <article className="p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/80 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-colors hover:border-light-primary/50">
      <div className="flex flex-col gap-1.5 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
          <span className="font-bold text-light-secondary">{writing.typeLabel}</span>
          <span aria-hidden="true">·</span>
          {showWorldName && (
            <>
              <span>{world.name}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="tabular-nums">{letterNumber}</span>
        </div>

        <h3 className="font-headline text-[24px] leading-snug font-semibold text-light-on-surface">
          {writing.title}
        </h3>

        <p
          className={`${
            writing.type === 'hindi' ? 'font-hindi text-[16px]' : 'font-body text-[15px]'
          } text-light-on-surface-variant leading-relaxed`}
        >
          {writing.excerpt}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onToggleSave(writing.id)}
          aria-label={isSaved ? `Remove ${writing.title} from saved` : `Save ${writing.title}`}
          aria-pressed={isSaved}
          className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            isSaved
              ? 'bg-light-secondary/10 border-light-secondary/40 text-light-secondary'
              : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:text-light-primary hover:border-light-primary/50'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <button
          type="button"
          onClick={() => onUnseal(world, writing)}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-bold tracking-[0.03em] hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          Unseal letter
        </button>
      </div>
    </article>
  );
}
