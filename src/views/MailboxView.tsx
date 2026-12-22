import { FormEvent, useState } from 'react';
import { Bookmark, Check, Copy, Mail, PenLine, Trash2 } from 'lucide-react';
import {
  ALL_ENTRIES,
  EmotionalWorld,
  MAILBOX_MOODS,
  SEALED_ENVELOPE_IMAGE,
  SealedNote,
  Writing,
} from '../data/worlds';
import { SafeArtworkImage } from '../components/WorldMedia';

interface MailboxViewProps {
  onOpenLetter: (world: EmotionalWorld, writing: Writing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  sealedNotes: SealedNote[];
  onSealNote: (content: string, moodLabel: string) => void;
  onDeleteNote: (id: string) => void;
}

export function MailboxView({
  onOpenLetter,
  savedIds,
  onToggleSave,
  sealedNotes,
  onSealNote,
  onDeleteNote,
}: MailboxViewProps) {
  const [selectedMood, setSelectedMood] = useState<string>('any');
  const [deskEntry, setDeskEntry] = useState(() => {
    return (
      ALL_ENTRIES.find((entry) => entry.writing.id === 'mt-1') || ALL_ENTRIES[0]
    );
  });
  const [noteInput, setNoteInput] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [copiedDesk, setCopiedDesk] = useState(false);

  const handleDrawLetter = () => {
    const pool =
      selectedMood === 'any'
        ? ALL_ENTRIES
        : ALL_ENTRIES.filter((entry) => entry.world.id === selectedMood);
    const source = pool.length ? pool : ALL_ENTRIES;
    const candidates =
      source.length > 1
        ? source.filter((item) => item.writing.id !== deskEntry.writing.id)
        : source;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setDeskEntry(pick);
    onOpenLetter(pick.world, pick.writing);
  };

  const handleSealSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) {
      setNoteStatus('Write a few words before sealing your note.');
      return;
    }
    const moodLabel =
      MAILBOX_MOODS.find((m) => m.id === selectedMood)?.label || 'Unspoken';
    onSealNote(trimmed, moodLabel);
    setNoteInput('');
    setNoteStatus('Sealed with care. Your unspoken thought is safe in your mailbox.');
  };

  const handleCopyDesk = async () => {
    try {
      const text = [
        deskEntry.writing.title,
        '',
        deskEntry.writing.primaryText,
        deskEntry.writing.secondaryText ? `\n${deskEntry.writing.secondaryText}` : '',
      ].join('\n');
      await navigator.clipboard.writeText(text);
      setCopiedDesk(true);
      window.setTimeout(() => setCopiedDesk(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const isDeskSaved = savedIds.includes(deskEntry.writing.id);

  return (
    <div className="flex flex-col flex-1">
      {/* Centered Mailbox Archway Hero */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-8 pt-10 pb-14 flex flex-col items-center text-center gap-6">
        <div className="w-56 h-56 md:w-64 md:h-64 rounded-t-full rounded-b-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm float-slow">
          <SafeArtworkImage
            src={SEALED_ENVELOPE_IMAGE}
            alt="Soft blush pink envelope sealed with a dusty rose wax seal and pressed wildflowers"
            className="w-full h-full object-cover"
          />
        </div>

        <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
          The Unspoken Mailbox
        </span>

        <h1 className="font-display text-[36px] leading-[1.1] md:text-[54px] md:leading-[1.08] font-semibold tracking-[-0.015em] text-light-on-surface text-balance max-w-3xl">
          Not sure what you are feeling tonight?
        </h1>

        <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-2xl">
          Let fate choose a sealed envelope for you. Pick the feeling closest to your heart, or draw a surprise Hindi shayari or English poem written for a moment just like this.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Choose a mood for your surprise letter"
        >
          {MAILBOX_MOODS.map((mood) => {
            const selected = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedMood(mood.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  selected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {mood.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleDrawLetter}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-bold hover:bg-light-primary-container active:scale-[0.98] transition-all cursor-pointer shadow-sm"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Draw a surprise letter</span>
        </button>
      </section>

      {/* Featured Letter on the Desk + Personal Diary Note */}
      <section className="flex-1 w-full bg-light-surface-container-low border-t border-light-outline-variant/60 py-14">
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          {/* Featured Letter Card */}
          <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-10 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-light-outline-variant/50 text-xs">
              <span className="font-bold text-light-secondary">
                {deskEntry.world.name} · {deskEntry.writing.typeLabel}
              </span>
              <span className="text-light-on-surface-variant tabular-nums">
                {deskEntry.writing.postmark}
              </span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <h2 className="font-display text-[32px] md:text-[42px] leading-[1.1] font-semibold text-light-on-surface">
                {deskEntry.writing.title}
              </h2>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyDesk}
                  aria-label="Copy verse"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container text-light-on-surface text-xs font-bold hover:bg-light-surface-container-high transition-colors cursor-pointer"
                >
                  {copiedDesk ? (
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
                  onClick={() => onToggleSave(deskEntry.writing.id)}
                  aria-label={isDeskSaved ? 'Remove bookmark' : 'Save letter'}
                  aria-pressed={isDeskSaved}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                    isDeskSaved
                      ? 'bg-light-secondary/10 border-light-secondary/40 text-light-secondary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isDeskSaved ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <p
              className={`${
                deskEntry.writing.type === 'hindi'
                  ? 'font-hindi text-[22px] leading-[1.85]'
                  : 'font-headline text-[24px] leading-[1.6]'
              } text-light-on-surface whitespace-pre-line`}
            >
              {deskEntry.writing.primaryText}
            </p>

            {deskEntry.writing.secondaryText && (
              <p className="text-[15px] leading-[1.6] text-light-on-surface-variant italic whitespace-pre-line">
                {deskEntry.writing.secondaryText}
              </p>
            )}

            <p className="text-[13px] text-light-on-surface-variant pt-4 border-t border-light-outline-variant/40">
              {deskEntry.writing.reflection}
            </p>
          </article>

          {/* Leave an Unspoken Note */}
          <section className="rounded-2xl bg-light-surface-container border border-light-outline-variant p-6 md:p-10 flex flex-col gap-3">
            <span className="text-xs font-bold tracking-[0.1em] text-light-secondary">
              Personal Diary Note
            </span>
            <h2 className="font-headline text-[28px] font-semibold text-light-on-surface">
              Fold an unspoken thought into the mailbox
            </h2>
            <p className="text-[15px] text-light-on-surface-variant">
              Write a line you have never sent to anyone. Seal it quietly here—it stays private in your browser.
            </p>

            <form onSubmit={handleSealSubmit} className="flex flex-col gap-4 pt-2">
              <textarea
                rows={4}
                value={noteInput}
                onChange={(e) => {
                  setNoteInput(e.target.value);
                  if (noteStatus) setNoteStatus('');
                }}
                placeholder="Dear silence, tonight I wish I could say..."
                aria-label="Write your unspoken thought"
                className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 text-[15px] leading-relaxed resize-y"
              />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold text-light-primary">
                  {noteStatus}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary text-xs font-bold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Seal this note</span>
                </button>
              </div>
            </form>
          </section>

          {/* Saved Personal Unspoken Notes */}
          {sealedNotes.length > 0 && (
            <section className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-[24px] font-semibold text-light-on-surface">
                  Your sealed notes
                </h3>
                <span className="text-xs text-light-on-surface-variant tabular-nums">
                  {sealedNotes.length}{' '}
                  {sealedNotes.length === 1 ? 'note' : 'notes'} kept locally
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {sealedNotes.map((note) => (
                  <article
                    key={note.id}
                    className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/80 p-5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs text-light-on-surface-variant">
                      <span>
                        <strong className="text-light-secondary font-bold">
                          {note.moodLabel}
                        </strong>
                        {' · '}
                        {note.createdAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label="Delete sealed note"
                        className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-secondary transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <p className="text-[15px] leading-relaxed text-light-on-surface whitespace-pre-line">
                      {note.content}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}
