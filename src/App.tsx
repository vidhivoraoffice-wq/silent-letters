/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ALL_ENTRIES,
  EmotionalWorld,
  PageView,
  SealedNote,
  Writing,
} from './data/worlds';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LetterModal } from './components/LetterModal';
import { HomeView } from './views/HomeView';
import { EmotionalWorldsView } from './views/EmotionalWorldsView';
import { WorldSanctuaryView } from './views/WorldSanctuaryView';
import { ArchiveView } from './views/ArchiveView';
import { MailboxView } from './views/MailboxView';

const SAVED_STORAGE_KEY = 'silent_letters_saved_ids_v1';
const NOTES_STORAGE_KEY = 'silent_letters_sealed_notes_v1';

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSealedNotes(): SealedNote[] {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeWorldId, setActiveWorldId] = useState<string>('blush-garden');
  const [modalEntry, setModalEntry] = useState<{
    world: EmotionalWorld;
    writing: Writing;
  } | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [sealedNotes, setSealedNotes] = useState<SealedNote[]>(() =>
    loadSealedNotes()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(sealedNotes));
    } catch {
      // Ignore storage quota issues
    }
  }, [sealedNotes]);

  const navigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const enterChapter = (worldId: string) => {
    setActiveWorldId(worldId);
    setCurrentPage('sanctuary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLetter = (world: EmotionalWorld, writing: Writing) => {
    setModalEntry({ world, writing });
  };

  const drawRandomLetter = () => {
    const pool =
      modalEntry && ALL_ENTRIES.length > 1
        ? ALL_ENTRIES.filter(
            (entry) => entry.writing.id !== modalEntry.writing.id
          )
        : ALL_ENTRIES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setModalEntry(pick);
  };

  const toggleSave = (writingId: string) => {
    setSavedIds((prev) =>
      prev.includes(writingId)
        ? prev.filter((id) => id !== writingId)
        : [...prev, writingId]
    );
  };

  const sealNote = (content: string, moodLabel: string) => {
    const createdAt = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());

    const note: SealedNote = {
      id: `note-${Date.now()}`,
      content,
      moodLabel,
      createdAt,
    };
    setSealedNotes((prev) => [note, ...prev]);
  };

  const deleteNote = (noteId: string) => {
    setSealedNotes((prev) => prev.filter((note) => note.id !== noteId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onSurprise={drawRandomLetter}
      />

      <main className="flex-1 flex flex-col">
        {currentPage === 'home' && (
          <HomeView
            activeWorldId={activeWorldId}
            onSelectWorld={setActiveWorldId}
            onEnterChapter={enterChapter}
            onOpenLetter={openLetter}
            onDrawSurprise={drawRandomLetter}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />
        )}

        {currentPage === 'worlds' && (
          <EmotionalWorldsView
            onEnterChapter={enterChapter}
            onOpenLetter={openLetter}
          />
        )}

        {currentPage === 'sanctuary' && (
          <WorldSanctuaryView
            worldId={activeWorldId}
            onSelectWorld={setActiveWorldId}
            onBackToWorlds={() => navigate('worlds')}
            onOpenLetter={openLetter}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />
        )}

        {currentPage === 'archive' && (
          <ArchiveView
            onOpenLetter={openLetter}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />
        )}

        {currentPage === 'mailbox' && (
          <MailboxView
            onOpenLetter={openLetter}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            sealedNotes={sealedNotes}
            onSealNote={sealNote}
            onDeleteNote={deleteNote}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <LetterModal
        entry={modalEntry}
        isSaved={modalEntry ? savedIds.includes(modalEntry.writing.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setModalEntry(null)}
        onDrawAnother={drawRandomLetter}
      />
    </div>
  );
}
