import { useEffect, useState } from 'react';
import { Bookmark, Check, Copy, X } from 'lucide-react';
import { EmotionalWorld, Writing } from '../data/worlds';

interface LetterModalProps {
  entry: { world: EmotionalWorld; writing: Writing } | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onDrawAnother: () => void;
}

export function LetterModal({
  entry,
  isSaved,
  onToggleSave,
  onClose,
  onDrawAnother,
}: LetterModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [entry?.writing.id]);

  useEffect(() => {
    if (!entry) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const { world, writing } = entry;

  const handleCopy = async () => {
    try {
      const text = [
        writing.title,
        '',
        writing.primaryText,
        writing.secondaryText ? `\n${writing.secondaryText}` : '',
        `\n— ${world.name}`,
      ].join('\n');
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1C16]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-letter-title"
      aria-describedby="modal-letter-meta modal-letter-body"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-unfold w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-6 md:p-9 shadow-xl">
        <header className="flex items-start justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <p
              id="modal-letter-meta"
              className="text-xs font-bold tracking-[0.06em] text-light-secondary"
            >
              {world.name} · {writing.typeLabel}
            </p>
            <h2
              id="modal-letter-title"
              className="font-headline text-[28px] md:text-[32px] leading-tight font-semibold text-light-on-surface"
            >
              {writing.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close letter"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div
          id="modal-letter-body"
          className="mb-7 flex flex-col gap-4 bg-light-surface-container-low rounded-xl p-6 border border-light-outline-variant/60"
        >
          <p
            className={`${
              writing.type === 'hindi'
                ? 'font-hindi text-[21px] leading-[1.85]'
                : 'font-headline text-[24px] leading-[1.55]'
            } text-light-on-surface whitespace-pre-line`}
          >
            {writing.primaryText}
          </p>

          {writing.secondaryText && (
            <p className="text-[15px] leading-[1.6] text-light-on-surface-variant italic whitespace-pre-line">
              {writing.secondaryText}
            </p>
          )}

          <p className="text-[13px] leading-relaxed text-light-on-surface-variant pt-3 border-t border-light-outline-variant/50">
            {writing.reflection}
          </p>
        </div>

        <footer className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-light-on-surface-variant tabular-nums">
              {writing.postmark}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-light-on-surface-variant hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-primary" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(writing.id)}
                aria-pressed={isSaved}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-light-secondary/10 text-light-secondary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-light-surface-container text-light-on-surface text-xs font-bold hover:bg-light-surface-container-high transition-colors cursor-pointer"
            >
              Fold back
            </button>
            <button
              type="button"
              onClick={onDrawAnother}
              className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Draw another
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
