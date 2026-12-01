import {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  Expand,
  Image as ImageIcon,
  PartyPopper,
} from 'lucide-react';
import {
  AmbientBackdrop,
  type BackdropMode,
} from './components/AmbientBackdrop';
import {BirthdayWishes} from './components/BirthdayWishes';
import {ConfettiCanvas} from './components/ConfettiCanvas';
import {InteractiveStage} from './components/InteractiveStage';
import {LightboxModal} from './components/LightboxModal';
import {
  DEFAULT_IDENTITY,
  PersonalizeModal,
  type SiteIdentity,
} from './components/PersonalizeModal';
import {ResilientImage} from './components/ResilientImage';
import {
  CHAPTERS,
  COLOR_GRADES,
  PORTRAITS,
  type ColorGradeId,
  type PortraitItem,
} from './data/portraits';

const IDENTITY_STORAGE_KEY = 'adebola-birthday-identity-v2';

function getMidnightCountdown() {
  const now = new Date();
  // Target tomorrow's midnight (local birthday start)
  const target = new Date(now);
  target.setHours(24, 0, 0, 0);
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function App() {
  // Lead with the joyful fuchsia-magenta gala portrait for vibrant birthday color
  const [activePortrait, setActivePortrait] = useState<PortraitItem>(
    PORTRAITS[3],
  );
  const [backdropMode, setBackdropMode] = useState<BackdropMode>('prism');
  const [colorGrade, setColorGrade] = useState<ColorGradeId>('original');
  const [lightboxPortrait, setLightboxPortrait] =
    useState<PortraitItem | null>(null);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({x: 0, y: 0});
  const [heroTilt, setHeroTilt] = useState({x: 0, y: 0});
  const [countdown, setCountdown] = useState(getMidnightCountdown);

  const [identity, setIdentity] = useState<SiteIdentity>(() => {
    try {
      const saved = window.localStorage.getItem(IDENTITY_STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_IDENTITY, ...JSON.parse(saved)};
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_IDENTITY;
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getMidnightCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        IDENTITY_STORAGE_KEY,
        JSON.stringify(identity),
      );
    } catch {
      // Ignore storage access errors
    }
  }, [identity]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({x, y});
    };
    window.addEventListener('mousemove', handleMove, {passive: true});
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const launchConfetti = () => {
    setConfettiTrigger((c) => c + 1);
  };

  const activeGrade =
    COLOR_GRADES.find((g) => g.id === colorGrade) || COLOR_GRADES[0];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#160822] text-[#FFFDF9]">
      {/* Living Colorful Portrait Background */}
      <AmbientBackdrop
        activePortrait={activePortrait}
        backdropMode={backdropMode}
        mouseOffset={mouseOffset}
      />

      {/* Interactive Confetti Celebration Layer */}
      <ConfettiCanvas burstTrigger={confettiTrigger} />

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/15 bg-[#160822]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4 lg:px-8">
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-white transition-colors hover:text-[#FBBF24] sm:text-2xl"
          >
            {identity.displayName}
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[#E9D5FF] md:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#overview"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors hover:border-[#EC4899] hover:text-white"
            >
              Celebration
            </a>
            <a
              href="#chapters"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors hover:border-[#FBBF24] hover:text-white"
            >
              Looks
            </a>
            <a
              href="#stage"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors hover:border-[#34D399] hover:text-white"
            >
              Studio
            </a>
            <a
              href="#wishes"
              className="whitespace-nowrap shrink-0 border-b border-transparent py-0.5 transition-colors hover:border-[#EC4899] hover:text-white"
            >
              Wishes
            </a>
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={launchConfetti}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#F59E0B] px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
            >
              <PartyPopper className="h-3.5 w-3.5" />
              <span>Celebrate</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SPLIT */}
        <section
          id="overview"
          className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-16"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Birthday Tribute & Living Backdrop Controls */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FBBF24]">
                  <span>Birthday Surprise</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F9A8D4]">Tomorrow, December 2</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#6EE7B7]">Celebration Edition</span>
                </div>

                <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem] [text-wrap:balance]">
                  {identity.tagline}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F3E8FF]">
                  {identity.dedication}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#wishes"
                    onClick={launchConfetti}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#EC4899] via-[#D946EF] to-[#F59E0B] px-6 py-3 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <span>Open Birthday Surprise</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxPortrait(activePortrait)}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>Inspect Portrait</span>
                  </button>
                </div>
              </div>

              {/* Workspace Toolbar: Colorful Background Modes + 6-Photo Switcher */}
              <div className="mt-10 space-y-5 rounded-2xl border border-white/15 bg-[#1B0A2B]/70 p-5 backdrop-blur-md">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#FDE68A]">
                    Colorful Background Glow
                  </span>
                  <div
                    className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#12061D]/85 p-1"
                    role="group"
                    aria-label="Background color glow style"
                  >
                    {(
                      [
                        {id: 'prism', label: 'Prism Glow'},
                        {id: 'vivid', label: 'Vivid Glass'},
                        {id: 'dreamy', label: 'Orchid Mist'},
                      ] as const
                    ).map((mode) => {
                      const active = backdropMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setBackdropMode(mode.id)}
                          className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-gradient-to-r from-[#EC4899] to-[#F59E0B] text-white'
                              : 'text-[#E2D4F0] hover:text-white'
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 flex items-center justify-between text-xs text-[#E2D4F0]">
                    <span>Tap any picture to change the page background</span>
                    <span className="font-mono tabular-nums text-[#FBBF24]">
                      {activePortrait.indexLabel} / 06
                    </span>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    {PORTRAITS.map((portrait) => {
                      const selected = portrait.id === activePortrait.id;
                      return (
                        <button
                          key={portrait.id}
                          type="button"
                          onClick={() => setActivePortrait(portrait)}
                          aria-label={`Set ${portrait.title} as active portrait and background`}
                          aria-pressed={selected}
                          className={`group relative aspect-[3/4] overflow-hidden rounded-xl border-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#FBBF24] ${
                            selected
                              ? 'scale-[1.04] shadow-lg'
                              : 'border-white/20 opacity-75 hover:opacity-100'
                          }`}
                          style={{
                            borderColor: selected
                              ? portrait.accentHex
                              : undefined,
                          }}
                        >
                          <ResilientImage
                            src={portrait.src}
                            alt={portrait.title}
                            className={`h-full w-full object-cover ${activeGrade.filterClass}`}
                            style={{objectPosition: portrait.objectPosition}}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Matching-Height 3D Tilt Hero Portrait */}
            <div className="lg:col-span-6">
              <div
                className="group relative h-full min-h-[460px] overflow-hidden rounded-3xl border-2 bg-[#1B0A2B] shadow-2xl transition-transform duration-300 ease-out lg:min-h-[600px]"
                style={{
                  borderColor: `${activePortrait.accentHex}99`,
                  transform: `perspective(1200px) rotateX(${-heroTilt.y * 4}deg) rotateY(${heroTilt.x * 4}deg)`,
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                  setHeroTilt({x, y});
                }}
                onMouseLeave={() => setHeroTilt({x: 0, y: 0})}
              >
                {PORTRAITS.map((portrait) => {
                  const isActive = portrait.id === activePortrait.id;
                  return (
                    <div
                      key={portrait.id}
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        opacity: isActive ? 1 : 0,
                        pointerEvents: isActive ? 'auto' : 'none',
                      }}
                    >
                      <ResilientImage
                        src={portrait.src}
                        alt={portrait.title}
                        title={portrait.title}
                        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${activeGrade.filterClass}`}
                        style={{objectPosition: portrait.objectPosition}}
                      />
                    </div>
                  );
                })}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160822]/90 via-black/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{color: activePortrait.accentHex}}
                    >
                      {activePortrait.chapterTitle}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl text-white sm:text-3xl">
                      {activePortrait.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-[#E9D5FF]">
                      {activePortrait.wardrobe}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxPortrait(activePortrait)}
                    aria-label="Open active portrait in fullscreen"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-[#EC4899] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column live birthday countdown strip below the hero split */}
          <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-white/15 bg-[#1B0A2B]/70 p-6 backdrop-blur-md sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#F9A8D4] sm:text-3xl">
                {countdown.hours}h
              </p>
              <p className="mt-1 text-xs text-[#E2D4F0]">
                Hours Until Birthday
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#C084FC] sm:text-3xl">
                {countdown.minutes}m
              </p>
              <p className="mt-1 text-xs text-[#E2D4F0]">
                Minutes Remaining
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#FBBF24] sm:text-3xl">
                {countdown.seconds}s
              </p>
              <p className="mt-1 text-xs text-[#E2D4F0]">
                Seconds Ticking Down
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#6EE7B7] sm:text-3xl">
                Dec 2
              </p>
              <p className="mt-1 text-xs text-[#E2D4F0]">
                Adebola&apos;s Big Day
              </p>
            </div>
          </div>
        </section>

        {/* COLORFUL MARQUEE RIBBON */}
        <div
          className="overflow-hidden border-y border-white/15 bg-gradient-to-r from-[#EC4899]/25 via-[#9333EA]/25 to-[#F59E0B]/25 py-3.5 backdrop-blur-sm"
          aria-hidden="true"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-serif text-lg italic tracking-wide text-white">
            <span>Happy Birthday in Advance, Adebola Salami Fatimah</span>
            <span className="text-[#FBBF24]">·</span>
            <span>Fuchsia &amp; Fluted Gold</span>
            <span className="text-[#6EE7B7]">·</span>
            <span>Orchid Lilac Elegance</span>
            <span className="text-[#F9A8D4]">·</span>
            <span>Emerald Light &amp; Gold Thread</span>
            <span className="text-[#FBBF24]">·</span>
            <span>Happy Birthday in Advance, Adebola Salami Fatimah</span>
            <span className="text-[#FBBF24]">·</span>
            <span>Fuchsia &amp; Fluted Gold</span>
            <span className="text-[#6EE7B7]">·</span>
            <span>Orchid Lilac Elegance</span>
            <span className="text-[#F9A8D4]">·</span>
            <span>Emerald Light &amp; Gold Thread</span>
          </div>
        </div>

        {/* CHAPTER LOOKBOOK — THREE CELEBRATION LOOKS */}
        <section
          id="chapters"
          aria-labelledby="chapters-heading"
          className="mx-auto max-w-[1200px] px-6 py-24 lg:px-8"
        >
          <div className="mb-14 max-w-2xl">
            <p className="mb-2 text-xs font-semibold text-[#F9A8D4]">
              Signature Celebration Looks
            </p>
            <h2
              id="chapters-heading"
              className="font-serif text-3xl font-normal tracking-tight text-white sm:text-4xl [text-wrap:balance]"
            >
              Three Vibrant Chapters of Style
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#E2D4F0]">
              From sequined magenta lace to orchid lavender tailoring and emerald studio close-ups—click any photo to turn the entire background into her colors.
            </p>
          </div>

          <div className="space-y-16">
            {CHAPTERS.map((chapter, chapterIdx) => {
              const pair = chapter.portraitIds
                .map((id) => PORTRAITS.find((p) => p.id === id))
                .filter((p): p is PortraitItem => Boolean(p));

              const reversed = chapterIdx % 2 === 1;

              return (
                <article
                  key={chapter.id}
                  className={`grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/15 bg-gradient-to-br ${chapter.gradientClass} p-6 backdrop-blur-md sm:p-8 lg:grid-cols-12 lg:gap-12`}
                >
                  <div
                    className={`lg:col-span-4 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className="flex items-center gap-2 text-xs font-semibold"
                      style={{color: chapter.accentHex}}
                    >
                      <span className="font-mono tabular-nums">
                        {chapter.actLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.subtitle}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#F3E8FF]">
                      {chapter.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => pair[0] && setActivePortrait(pair[0])}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#160822] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>Set Look as Background</span>
                      </button>
                    </div>
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {pair.map((portrait) => {
                      const isBackdrop = portrait.id === activePortrait.id;
                      return (
                        <div
                          key={portrait.id}
                          className="group relative overflow-hidden rounded-2xl border-2 bg-[#1B0A2B] transition-colors duration-200"
                          style={{
                            borderColor: isBackdrop
                              ? portrait.accentHex
                              : 'rgba(255,255,255,0.16)',
                          }}
                        >
                          <div className="aspect-[4/5] overflow-hidden">
                            <ResilientImage
                              src={portrait.src}
                              alt={portrait.title}
                              title={portrait.title}
                              className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${activeGrade.filterClass}`}
                              style={{objectPosition: portrait.objectPosition}}
                            />
                          </div>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160822]/90 via-black/10 to-transparent" />

                          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                            <div>
                              <p
                                className="font-mono text-[11px] tabular-nums"
                                style={{color: portrait.accentHex}}
                              >
                                Frame {portrait.indexLabel}
                                {isBackdrop ? ' · Active Background' : ''}
                              </p>
                              <h4 className="mt-1 font-serif text-xl text-white">
                                {portrait.title}
                              </h4>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setActivePortrait(portrait)}
                                aria-label={`Set ${portrait.title} as page background`}
                                title="Set as page background"
                                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                                  isBackdrop
                                    ? 'border-[#FBBF24] bg-[#FBBF24] text-[#160822]'
                                    : 'border-white/25 bg-black/50 text-white hover:bg-white/20'
                                }`}
                              >
                                <ImageIcon className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setLightboxPortrait(portrait)}
                                aria-label={`Open ${portrait.title} fullscreen`}
                                title="Open fullscreen"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-white transition-colors hover:bg-white/20"
                              >
                                <Expand className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE STUDIO */}
        <InteractiveStage
          activePortrait={activePortrait}
          onSelectPortrait={setActivePortrait}
          onOpenLightbox={setLightboxPortrait}
          colorGrade={colorGrade}
          onChangeColorGrade={setColorGrade}
        />

        {/* BIRTHDAY SURPRISE CARD & WISHES BOARD */}
        <BirthdayWishes
          onCelebrate={launchConfetti}
          onSelectPortrait={setActivePortrait}
        />

        {/* COMPLETE PHOTO ARCHIVE */}
        <section
          id="gallery"
          aria-labelledby="contact-sheet-heading"
          className="mx-auto max-w-[1200px] px-6 pb-24 pt-12 lg:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#6EE7B7]">
                All Six Portraits
              </p>
              <h2
                id="contact-sheet-heading"
                className="font-serif text-3xl font-normal tracking-tight text-white sm:text-4xl"
              >
                Adebola&apos;s Birthday Gallery
              </h2>
            </div>
            <p className="text-xs text-[#E2D4F0]">
              Active Color Vibe:{' '}
              <span className="font-semibold text-white">
                {activeGrade.label}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTRAITS.map((portrait) => {
              const isBackdrop = portrait.id === activePortrait.id;
              return (
                <div
                  key={portrait.id}
                  className="group overflow-hidden rounded-2xl border-2 bg-[#1B0A2B]/80 backdrop-blur-md transition-colors duration-200"
                  style={{
                    borderColor: isBackdrop
                      ? portrait.accentHex
                      : 'rgba(255,255,255,0.14)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPortrait(portrait)}
                    className="block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#12061D]">
                      <ResilientImage
                        src={portrait.src}
                        alt={portrait.title}
                        title={portrait.title}
                        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${activeGrade.filterClass}`}
                        style={{objectPosition: portrait.objectPosition}}
                      />
                    </div>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#E2D4F0]">
                      <span
                        className="font-mono tabular-nums"
                        style={{color: portrait.accentHex}}
                      >
                        {portrait.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{portrait.chapterTitle}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl text-white">
                      {portrait.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#D8B4FE]">
                      {portrait.poseNote}.
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-4">
                      <button
                        type="button"
                        onClick={() => setActivePortrait(portrait)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                          isBackdrop
                            ? 'bg-gradient-to-r from-[#EC4899] to-[#F59E0B] text-white'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>
                          {isBackdrop ? 'Active Backdrop' : 'Use as Background'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setLightboxPortrait(portrait)}
                        className="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#FDE68A] hover:text-white"
                      >
                        View Fullscreen
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-white/15 bg-[#12061D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#D8B4FE] sm:flex-row sm:items-center lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-base font-semibold text-white">
              {identity.displayName}
            </span>
            <span aria-hidden="true">·</span>
            <span>December 2 Birthday Celebration</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setIsPersonalizeOpen(true)}
              className="hover:text-white"
            >
              Edit Tribute
            </button>
            <button
              type="button"
              onClick={launchConfetti}
              className="hover:text-[#FBBF24]"
            >
              Launch Confetti
            </button>
            <a href="#overview" className="hover:text-white">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox */}
      <LightboxModal
        portrait={lightboxPortrait}
        activeBackdropId={activePortrait.id}
        colorGrade={colorGrade}
        onChangeColorGrade={setColorGrade}
        onSelectPortrait={(next) => {
          setLightboxPortrait(next);
          setActivePortrait(next);
        }}
        onPinBackdrop={(pinned) => setActivePortrait(pinned)}
        onClose={() => setLightboxPortrait(null)}
      />

      {/* Personalization Modal */}
      <PersonalizeModal
        isOpen={isPersonalizeOpen}
        identity={identity}
        onSave={setIdentity}
        onClose={() => setIsPersonalizeOpen(false)}
      />
    </div>
  );
}
