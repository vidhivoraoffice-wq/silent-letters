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
  WORLDS,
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
  const [currentPage, setCurrentPage] = useState<PageView>(() => {
    const path = window.location.pathname;
    if (path.startsWith('/writing/')) return 'home';
    if (path === '/worlds') return 'worlds';
    if (path.startsWith('/world/')) return 'sanctuary';
    if (path === '/archive') return 'archive';
    if (path === '/mailbox') return 'mailbox';
    return 'home';
  });

  const [activeWorldId, setActiveWorldId] = useState<string>(() => {
    const path = window.location.pathname;
    if (path.startsWith('/world/')) {
      const slug = path.replace('/world/', '');
      const found = WORLDS.find((w) => w.urlSlug === slug);
      if (found) return found.id;
    }
    return 'blush-garden';
  });

  const [modalEntry, setModalEntry] = useState<{
    world: EmotionalWorld;
    writing: Writing;
  } | null>(() => {
    const path = window.location.pathname;
    if (path.startsWith('/writing/')) {
      const slug = path.replace('/writing/', '');
      const found = ALL_ENTRIES.find((e) => e.writing.urlSlug === slug);
      if (found) return found;
    }
    return null;
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedIds());
  const [sealedNotes, setSealedNotes] = useState<SealedNote[]>(() =>
    loadSealedNotes()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(sealedNotes));
    } catch {
      // ignore
    }
  }, [sealedNotes]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/' || path === '') {
        setCurrentPage('home');
        setModalEntry(null);
      } else if (path === '/worlds') {
        setCurrentPage('worlds');
        setModalEntry(null);
      } else if (path === '/archive') {
        setCurrentPage('archive');
        setModalEntry(null);
      } else if (path === '/mailbox') {
        setCurrentPage('mailbox');
        setModalEntry(null);
      } else if (path.startsWith('/world/')) {
        const slug = path.replace('/world/', '');
        const found = WORLDS.find((w) => w.urlSlug === slug);
        if (found) {
          setActiveWorldId(found.id);
          setCurrentPage('sanctuary');
        }
        setModalEntry(null);
      } else if (path.startsWith('/writing/')) {
        const slug = path.replace('/writing/', '');
        const found = ALL_ENTRIES.find((e) => e.writing.urlSlug === slug);
        if (found) {
          setModalEntry(found);
        }
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Comprehensive SEO, AEO & Structured Data (JSON-LD) Management
  useEffect(() => {
    const defaultTitle = 'Silent Letters – Botanical Poetry & Hindi Shayari Sanctuary';
    const defaultDesc =
      'Step into seven emotional worlds of English poetry, Hindi shayaris, and handwritten letters. Where emotions become stories and silence finds its voice.';
    const baseUrl = 'https://silent-letters.vercel.app';

    let title = defaultTitle;
    let description = defaultDesc;
    let canonical = baseUrl + '/';
    let schemaList: any[] = [];

    // Organization Schema (Off-Page SEO & Rich Results)
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Silent Letters',
      url: baseUrl,
      logo: `${baseUrl}/src/assets/images/hero_portal_sky_1797833834344.jpg`,
      description: defaultDesc,
    };
    schemaList.push(organizationSchema);

    if (modalEntry) {
      title = modalEntry.writing.seoTitle;
      description = modalEntry.writing.metaDescription;
      canonical = `${baseUrl}/writing/${modalEntry.writing.urlSlug}`;

      const poemSchema = {
        '@context': 'https://schema.org',
        '@type': 'Poem',
        name: modalEntry.writing.title,
        author: {
          '@type': 'Person',
          name: modalEntry.writing.author,
        },
        inLanguage: modalEntry.writing.type === 'hindi' ? 'hi' : 'en',
        datePublished: modalEntry.writing.publicationDate,
        text: modalEntry.writing.primaryText,
        description: modalEntry.writing.metaDescription,
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: modalEntry.world.name,
        },
      };

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: modalEntry.world.name,
            item: `${baseUrl}/world/${modalEntry.world.urlSlug}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: modalEntry.writing.title,
            item: canonical,
          },
        ],
      };
      schemaList.push(poemSchema, breadcrumbSchema);
    } else if (currentPage === 'home') {
      title = 'Silent Letters – Botanical Poetry & Hindi Shayari Sanctuary';
      description = defaultDesc;
      canonical = baseUrl + '/';

      const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Silent Letters',
        url: baseUrl,
        description: defaultDesc,
      };

      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Silent Letters?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Silent Letters is an emotional poetry universe featuring English poetry, Hindi shayaris, and handwritten letters across seven thematic worlds.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I find poetry for a specific mood?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can select any emotional realm from the homepage or use the Unspoken Mailbox to draw a surprise letter tailored to your feelings tonight.',
            },
          },
        ],
      };
      schemaList.push(websiteSchema, faqSchema);
    } else if (currentPage === 'worlds') {
      title = 'Emotional Worlds – Seven Chapters of the Human Heart | Silent Letters';
      description =
        'Explore seven living worlds of poetry and shayari: Blush Garden, Sunshine Corner, Broken Room, Memory Lane, Midnight Thoughts, Healing Garden, and Brave Hearts.';
      canonical = `${baseUrl}/worlds`;
    } else if (currentPage === 'sanctuary') {
      const world = WORLDS.find((w) => w.id === activeWorldId) || WORLDS[0];
      title = `${world.name} – ${world.emotion} Poetry & Shayari | Silent Letters`;
      description = world.description;
      canonical = `${baseUrl}/world/${world.urlSlug}`;
    } else if (currentPage === 'archive') {
      title = 'Literary Archive – All Poems & Hindi Shayaris | Silent Letters';
      description =
        'Browse every handwritten-style letter, English poem, and Hindi shayari across all seven emotional worlds of Silent Letters.';
      canonical = `${baseUrl}/archive`;
    } else if (currentPage === 'mailbox') {
      title = 'The Unspoken Mailbox – Random Poetry & Personal Diary | Silent Letters';
      description =
        'Draw a surprise letter, pick a mood for your feeling tonight, and fold your own unspoken notes into your private browser mailbox.';
      canonical = `${baseUrl}/mailbox`;
    }

    document.title = title;

    let metaDescEl = document.querySelector('meta[name="description"]');
    if (!metaDescEl) {
      metaDescEl = document.createElement('meta');
      metaDescEl.setAttribute('name', 'description');
      document.head.appendChild(metaDescEl);
    }
    metaDescEl.setAttribute('content', description);

    let ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (!ogTitleEl) {
      ogTitleEl = document.createElement('meta');
      ogTitleEl.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitleEl);
    }
    ogTitleEl.setAttribute('content', title);

    let ogDescEl = document.querySelector('meta[property="og:description"]');
    if (!ogDescEl) {
      ogDescEl = document.createElement('meta');
      ogDescEl.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescEl);
    }
    ogDescEl.setAttribute('content', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);

    // Update JSON-LD script(s)
    let jsonLdEl = document.querySelector('script[type="application/ld+json"]');
    if (!jsonLdEl) {
      jsonLdEl = document.createElement('script');
      jsonLdEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdEl);
    }
    jsonLdEl.textContent = JSON.stringify(schemaList);
  }, [currentPage, activeWorldId, modalEntry]);

  const navigate = (page: PageView) => {
    setCurrentPage(page);
    setModalEntry(null);
    let routePath = '/';
    if (page === 'worlds') routePath = '/worlds';
    if (page === 'archive') routePath = '/archive';
    if (page === 'mailbox') routePath = '/mailbox';
    window.history.pushState({}, '', routePath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const enterChapter = (worldId: string) => {
    setActiveWorldId(worldId);
    setCurrentPage('sanctuary');
    setModalEntry(null);
    const world = WORLDS.find((w) => w.id === worldId);
    if (world) {
      window.history.pushState({}, '', `/world/${world.urlSlug}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLetter = (world: EmotionalWorld, writing: Writing) => {
    setModalEntry({ world, writing });
    window.history.pushState({}, '', `/writing/${writing.urlSlug}`);
  };

  const closeLetter = () => {
    setModalEntry(null);
    let routePath = '/';
    if (currentPage === 'worlds') routePath = '/worlds';
    if (currentPage === 'sanctuary') {
      const world = WORLDS.find((w) => w.id === activeWorldId);
      routePath = world ? `/world/${world.urlSlug}` : '/worlds';
    }
    if (currentPage === 'archive') routePath = '/archive';
    if (currentPage === 'mailbox') routePath = '/mailbox';
    window.history.pushState({}, '', routePath);
  };

  const drawRandomLetter = () => {
    const pool =
      modalEntry && ALL_ENTRIES.length > 1
        ? ALL_ENTRIES.filter(
            (entry) => entry.writing.id !== modalEntry.writing.id
          )
        : ALL_ENTRIES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openLetter(pick.world, pick.writing);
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
        onClose={closeLetter}
        onDrawAnother={drawRandomLetter}
      />
    </div>
  );
}
