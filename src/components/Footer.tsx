import { Mail } from 'lucide-react';
import { PageView } from '../data/worlds';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full border-t border-light-outline-variant/60 bg-light-surface-container-lowest py-8">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2.5 text-light-primary hover:opacity-80 transition-opacity cursor-pointer"
        >
          <Mail className="w-5 h-5" aria-hidden="true" />
          <span className="font-headline text-[22px] font-semibold text-light-on-surface">
            Silent Letters
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('worlds')}
            className="hover:text-light-secondary transition-colors cursor-pointer"
          >
            Emotional Worlds
          </button>
          <button
            type="button"
            onClick={() => onNavigate('archive')}
            className="hover:text-light-secondary transition-colors cursor-pointer"
          >
            Archive
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mailbox')}
            className="hover:text-light-secondary transition-colors cursor-pointer"
          >
            Mailbox
          </button>
        </div>

        <p className="text-[13px] text-light-on-surface-variant text-center sm:text-right max-w-xs">
          Where emotions become stories, memories become letters, and silence finds its voice.
        </p>
      </div>
    </footer>
  );
}
