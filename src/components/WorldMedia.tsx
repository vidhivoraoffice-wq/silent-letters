import { useState } from 'react';
import { EmotionalWorld } from '../data/worlds';

interface WorldMediaProps {
  world: EmotionalWorld;
  className?: string;
  imageClassName?: string;
}

function HerbariumPlate({
  variant,
  chapter,
  label,
}: {
  variant: 'memory-lane' | 'healing-garden' | 'brave-hearts';
  chapter: string;
  label: string;
}) {
  if (variant === 'memory-lane') {
    return (
      <div className="relative w-full h-full bg-[#EFE7D8] overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 600 450"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={`Botanical archival plate for ${label}`}
        >
          <defs>
            <linearGradient id="ml-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5EFE3" />
              <stop offset="55%" stopColor="#E9DEC9" />
              <stop offset="100%" stopColor="#D7C6AA" />
            </linearGradient>
            <radialGradient id="ml-glow" cx="50%" cy="42%" r="52%">
              <stop offset="0%" stopColor="#FCF9EF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#E9DEC9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="450" fill="url(#ml-bg)" />
          <rect width="600" height="450" fill="url(#ml-glow)" />
          <rect x="28" y="28" width="544" height="394" fill="none" stroke="#9A8160" strokeWidth="1" strokeOpacity="0.35" />
          <rect x="36" y="36" width="528" height="378" fill="none" stroke="#9A8160" strokeWidth="0.6" strokeOpacity="0.25" />

          {/* Tilted vintage postcard silhouette */}
          <g transform="rotate(-7 245 230)">
            <rect x="135" y="128" width="220" height="148" rx="4" fill="#FCF9EF" stroke="#A68B66" strokeWidth="1.2" strokeOpacity="0.55" />
            <rect x="150" y="143" width="190" height="118" fill="#F2EAD9" stroke="#C7B69B" strokeWidth="0.8" />
            <line x1="255" y1="168" x2="322" y2="168" stroke="#97472E" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="255" y1="184" x2="314" y2="184" stroke="#8C775C" strokeWidth="0.9" strokeOpacity="0.38" />
            <line x1="255" y1="200" x2="305" y2="200" stroke="#8C775C" strokeWidth="0.9" strokeOpacity="0.32" />
            <circle cx="315" cy="158" r="10" fill="none" stroke="#97472E" strokeWidth="1" strokeOpacity="0.45" />
          </g>

          {/* Pressed botanical sprig & dried petals */}
          <g stroke="#5F4F3D" strokeLinecap="round" fill="none" strokeWidth="1.8" opacity="0.82">
            <path d="M355 360 C342 292, 338 228, 368 118" />
            <path d="M348 278 C312 260, 290 232, 286 205" />
            <path d="M344 232 C382 214, 412 188, 424 156" />
            <path d="M353 178 C322 162, 304 140, 300 118" />
          </g>
          <g fill="#B67A62" fillOpacity="0.62">
            <ellipse cx="282" cy="198" rx="18" ry="9" transform="rotate(-32 282 198)" />
            <ellipse cx="428" cy="152" rx="20" ry="9" transform="rotate(24 428 152)" />
            <ellipse cx="298" cy="112" rx="16" ry="8" transform="rotate(-36 298 112)" />
            <ellipse cx="372" cy="108" rx="15" ry="9" transform="rotate(-12 372 108)" />
          </g>
          <g fill="#8A9B7E" fillOpacity="0.58">
            <ellipse cx="322" cy="248" rx="16" ry="7" transform="rotate(-48 322 248)" />
            <ellipse cx="386" cy="202" rx="16" ry="7" transform="rotate(34 386 202)" />
            <ellipse cx="328" cy="156" rx="14" ry="6" transform="rotate(-52 328 156)" />
          </g>

          {/* Archival figure label */}
          <text x="52" y="388" fill="#5A4B38" fontFamily="PT Sans, sans-serif" fontSize="11" letterSpacing="2">
            PLATE {chapter} · PRESSED SPECIMEN
          </text>
          <text x="548" y="388" textAnchor="end" fill="#97472E" fontFamily="Cormorant Infant, Georgia, serif" fontStyle="italic" fontSize="17">
            Herbarium Archive
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'healing-garden') {
    return (
      <div className="relative w-full h-full bg-[#E6ECE5] overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 600 450"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={`Botanical archival plate for ${label}`}
        >
          <defs>
            <linearGradient id="hg-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F6F0" />
              <stop offset="60%" stopColor="#DCE5DB" />
              <stop offset="100%" stopColor="#B8CBB9" />
            </linearGradient>
            <radialGradient id="hg-sun" cx="50%" cy="32%" r="36%">
              <stop offset="0%" stopColor="#FCF9EF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FCF9EF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="450" fill="url(#hg-bg)" />
          <circle cx="300" cy="148" r="150" fill="url(#hg-sun)" />
          <rect x="28" y="28" width="544" height="394" fill="none" stroke="#183828" strokeWidth="1" strokeOpacity="0.22" />
          <path d="M180 422 L180 205 A120 120 0 0 1 420 205 L420 422" fill="none" stroke="#183828" strokeWidth="1" strokeOpacity="0.22" />

          {/* Botanical fern & white lily stems */}
          <g stroke="#1F4633" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.88">
            <path d="M300 390 C298 310, 296 235, 300 132" />
            <path d="M298 338 C252 308, 224 272, 212 222" />
            <path d="M300 330 C346 300, 378 265, 392 214" />
          </g>
          {/* Leaves */}
          <g fill="#2F5943" fillOpacity="0.72">
            <path d="M297 302 C256 296, 228 274, 218 242 C254 248, 282 268, 297 302 Z" />
            <path d="M301 286 C342 280, 372 256, 384 224 C346 232, 318 252, 301 286 Z" />
            <path d="M297 238 C264 228, 242 206, 236 180 C266 188, 286 208, 297 238 Z" />
            <path d="M301 224 C334 214, 356 194, 364 166 C332 176, 312 194, 301 224 Z" />
          </g>
          {/* Delicate alabaster lily bloom */}
          <g transform="translate(300 134)">
            <ellipse cx="0" cy="-28" rx="13" ry="30" fill="#FCF9EF" stroke="#8FA893" strokeWidth="0.9" />
            <ellipse cx="-24" cy="-10" rx="12" ry="28" transform="rotate(-48 -24 -10)" fill="#FCF9EF" stroke="#8FA893" strokeWidth="0.9" />
            <ellipse cx="24" cy="-10" rx="12" ry="28" transform="rotate(48 24 -10)" fill="#FCF9EF" stroke="#8FA893" strokeWidth="0.9" />
            <ellipse cx="-16" cy="14" rx="10" ry="22" transform="rotate(-118 -16 14)" fill="#F7F4E9" stroke="#8FA893" strokeWidth="0.8" />
            <ellipse cx="16" cy="14" rx="10" ry="22" transform="rotate(118 16 14)" fill="#F7F4E9" stroke="#8FA893" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="6" fill="#C9A25B" fillOpacity="0.85" />
          </g>

          <text x="52" y="388" fill="#183828" fontFamily="PT Sans, sans-serif" fontSize="11" letterSpacing="2" opacity="0.8">
            PLATE {chapter} · MORNING RENEWAL
          </text>
          <text x="548" y="388" textAnchor="end" fill="#183828" fontFamily="Cormorant Infant, Georgia, serif" fontStyle="italic" fontSize="17" opacity="0.85">
            Sanctuary Flora
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#EFE4D8] overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 600 450"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Botanical archival plate for ${label}`}
      >
        <defs>
          <linearGradient id="bh-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5ECE2" />
            <stop offset="48%" stopColor="#E6B99B" />
            <stop offset="100%" stopColor="#97472E" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient id="bh-ridge1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5D483F" />
            <stop offset="100%" stopColor="#2F2621" />
          </linearGradient>
          <linearGradient id="bh-ridge2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F3B2D" />
            <stop offset="100%" stopColor="#14271E" />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#bh-sky)" />
        {/* Rising dawn sun */}
        <circle cx="300" cy="215" r="78" fill="#FCF9EF" fillOpacity="0.88" />
        <circle cx="300" cy="215" r="118" fill="none" stroke="#FCF9EF" strokeWidth="1" strokeOpacity="0.45" />
        <circle cx="300" cy="215" r="154" fill="none" stroke="#FCF9EF" strokeWidth="0.7" strokeOpacity="0.3" />

        {/* Distant mountain ridges */}
        <path d="M0 300 L95 218 L185 268 L295 190 L415 265 L515 204 L600 260 L600 450 L0 450 Z" fill="url(#bh-ridge1)" fillOpacity="0.72" />
        <path d="M0 338 L120 278 L235 322 L355 256 L478 308 L600 272 L600 450 L0 450 Z" fill="url(#bh-ridge2)" />
        <rect x="28" y="28" width="544" height="394" fill="none" stroke="#FCF9EF" strokeWidth="1" strokeOpacity="0.32" />

        <text x="52" y="388" fill="#FCF9EF" fontFamily="PT Sans, sans-serif" fontSize="11" letterSpacing="2" opacity="0.88">
          PLATE {chapter} · BEFORE THE DAWN
        </text>
        <text x="548" y="388" textAnchor="end" fill="#FCF9EF" fontFamily="Cormorant Infant, Georgia, serif" fontStyle="italic" fontSize="17" opacity="0.92">
          Horizon Study
        </text>
      </svg>
    </div>
  );
}

export function WorldMedia({ world, className = '', imageClassName = '' }: WorldMediaProps) {
  const [failed, setFailed] = useState(false);

  if (world.image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-light-surface-container ${className}`}>
        <img
          src={world.image}
          alt={`${world.name} — ${world.emotion}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-light-surface-container ${className}`}>
      <HerbariumPlate
        variant={world.plateVariant || 'healing-garden'}
        chapter={world.chapter}
        label={world.name}
      />
    </div>
  );
}

export function SafeArtworkImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-light-surface-container flex items-center justify-center p-6 text-center">
        <span className="font-headline text-title-lg text-light-primary">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
