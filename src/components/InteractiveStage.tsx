import {useEffect, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  Pause,
  Play,
} from 'lucide-react';
import {
  COLOR_GRADES,
  PORTRAITS,
  type ColorGradeId,
  type PortraitItem,
} from '../data/portraits';
import {ResilientImage} from './ResilientImage';

export type StageMode = 'kinetic' | 'triptych' | 'mosaic' | 'slideshow';

interface InteractiveStageProps {
  activePortrait: PortraitItem;
  onSelectPortrait: (portrait: PortraitItem) => void;
  onOpenLightbox: (portrait: PortraitItem) => void;
  colorGrade: ColorGradeId;
  onChangeColorGrade: (grade: ColorGradeId) => void;
}

export function InteractiveStage({
  activePortrait,
  onSelectPortrait,
  onOpenLightbox,
  colorGrade,
  onChangeColorGrade,
}: InteractiveStageProps) {
  const [stageMode, setStageMode] = useState<StageMode>('kinetic');
  const [isPlaying, setIsPlaying] = useState(true);
  const [intervalMs, setIntervalMs] = useState<4000 | 7000>(4000);
  const [triptychFocus, setTriptychFocus] = useState<number>(1);
  const [tilt, setTilt] = useState<{x: number; y: number}>({x: 0, y: 0});

  const activeIndex = PORTRAITS.findIndex((p) => p.id === activePortrait.id);
  const activeGrade =
    COLOR_GRADES.find((g) => g.id === colorGrade) || COLOR_GRADES[0];

  useEffect(() => {
    if (stageMode !== 'slideshow' || !isPlaying) return;
    const timer = window.setInterval(() => {
      const nextIdx = (activeIndex + 1) % PORTRAITS.length;
      onSelectPortrait(PORTRAITS[nextIdx]);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [stageMode, isPlaying, intervalMs, activeIndex, onSelectPortrait]);

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + PORTRAITS.length) % PORTRAITS.length;
    onSelectPortrait(PORTRAITS[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % PORTRAITS.length;
    onSelectPortrait(PORTRAITS[nextIdx]);
  };

  // Three signature looks for Triptych mode (one from each wardrobe shoot)
  const triptychPortraits = [PORTRAITS[0], PORTRAITS[1], PORTRAITS[3]];

  return (
    <section
      id="stage"
      aria-labelledby="stage-heading"
      className="relative mx-auto max-w-[1200px] px-6 py-24 lg:px-8"
    >
      {/* Section Header & Interactive Controls */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-semibold text-[#FBBF24]">
            Interactive Portrait Playground
          </p>
          <h2
            id="stage-heading"
            className="font-serif text-3xl font-normal tracking-tight text-white sm:text-4xl [text-wrap:balance]"
          >
            Celebrate Every Portrait in Motion
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#E2D4F0]">
            Switch views to fan through her portraits in 3D depth, compare looks side-by-side, apply vibrant color grades, or pin any frame as the live backdrop.
          </p>
        </div>

        {/* Mode Selector Tabs (functional buttons) */}
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/15 bg-[#1B0A2B]/85 p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Interactive gallery modes"
        >
          {(
            [
              {id: 'kinetic', label: 'Kinetic Fan'},
              {id: 'triptych', label: 'Triptych'},
              {id: 'mosaic', label: 'Bento Mosaic'},
              {id: 'slideshow', label: 'Birthday Reel'},
            ] as const
          ).map((tab) => {
            const active = stageMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageMode(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] ${
                  active
                    ? 'bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#F59E0B] text-white shadow-md'
                    : 'text-[#E2D4F0] hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Color-Grade Studio Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#1B0A2B]/80 px-5 py-3.5 backdrop-blur-md sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 text-xs text-[#E2D4F0]">
          <span className="font-semibold text-[#FBBF24]">Color Vibe</span>
          <span aria-hidden="true">·</span>
          <span>{activeGrade.accentNote}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COLOR_GRADES.map((grade) => {
            const isSelected = colorGrade === grade.id;
            return (
              <button
                key={grade.id}
                type="button"
                onClick={() => onChangeColorGrade(grade.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] ${
                  isSelected
                    ? 'bg-white text-[#1B0A2B]'
                    : 'bg-white/10 text-[#F3E8FF] hover:bg-white/20 hover:text-white'
                }`}
              >
                {grade.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: KINETIC DEPTH FAN */}
      {stageMode === 'kinetic' && (
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#230E38]/85 via-[#170924]/85 to-[#2D102D]/85 px-4 py-12 backdrop-blur-xl sm:px-8">
          <div
            className="relative mx-auto flex h-[430px] max-w-4xl items-center justify-center sm:h-[490px]"
            style={{perspective: '1400px'}}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
              setTilt({x, y});
            }}
            onMouseLeave={() => setTilt({x: 0, y: 0})}
          >
            {PORTRAITS.map((portrait, index) => {
              let offset = index - activeIndex;
              if (offset > PORTRAITS.length / 2) offset -= PORTRAITS.length;
              if (offset < -PORTRAITS.length / 2) offset += PORTRAITS.length;

              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const translateX = offset * 175;
              const translateZ = -absOffset * 130;
              const rotateY = isCenter
                ? tilt.x * 7
                : offset < 0
                  ? 22
                  : -22;
              const rotateX = isCenter ? -tilt.y * 5 : 0;
              const scale = isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.14);
              const opacity = absOffset > 2 ? 0 : 1 - absOffset * 0.24;

              return (
                <button
                  key={portrait.id}
                  type="button"
                  onClick={() =>
                    isCenter
                      ? onOpenLightbox(portrait)
                      : onSelectPortrait(portrait)
                  }
                  aria-label={
                    isCenter
                      ? `Open ${portrait.title} in fullscreen lightbox`
                      : `Focus ${portrait.title}`
                  }
                  className="group absolute aspect-[4/5] w-[240px] overflow-hidden rounded-2xl border-2 bg-[#1B0A2B] text-left shadow-2xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBBF24] sm:w-[300px]"
                  style={{
                    zIndex: 20 - absOffset,
                    opacity,
                    borderColor: isCenter
                      ? portrait.accentHex
                      : 'rgba(255,255,255,0.2)',
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                    pointerEvents: absOffset > 2 ? 'none' : 'auto',
                  }}
                >
                  <ResilientImage
                    src={portrait.src}
                    alt={portrait.title}
                    title={portrait.title}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${activeGrade.filterClass}`}
                    style={{objectPosition: portrait.objectPosition}}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160822]/90 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div
                      className="mb-1 flex items-center gap-2 font-mono text-[11px] tabular-nums"
                      style={{color: portrait.accentHex}}
                    >
                      <span>{portrait.indexLabel}</span>
                      <span aria-hidden="true">/</span>
                      <span>06</span>
                    </div>
                    <h3 className="font-serif text-xl text-white">
                      {portrait.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-[#E2D4F0]">
                      {portrait.chapterTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Footer Navigation */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row">
            <div className="flex items-center gap-3 text-sm text-[#E2D4F0]">
              <span className="font-mono text-xs tabular-nums text-[#FBBF24]">
                {activePortrait.indexLabel} / 06
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePortrait.poseNote}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous portrait"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next portrait"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenLightbox(activePortrait)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#EC4899] to-[#F59E0B] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Inspect Fullscreen</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: TRIPTYCH CURTAIN */}
      {stageMode === 'triptych' && (
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-white/15 bg-[#1B0A2B]/80 p-4 backdrop-blur-xl md:h-[540px] md:grid-cols-12">
          {triptychPortraits.map((portrait, idx) => {
            const isFocused = triptychFocus === idx;
            const colClass = isFocused ? 'md:col-span-6' : 'md:col-span-3';
            return (
              <div
                key={portrait.id}
                onMouseEnter={() => {
                  setTriptychFocus(idx);
                  onSelectPortrait(portrait);
                }}
                className={`group relative min-h-[340px] overflow-hidden rounded-2xl border bg-[#140620] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:min-h-0 ${colClass}`}
                style={{
                  borderColor: isFocused
                    ? portrait.accentHex
                    : 'rgba(255,255,255,0.15)',
                }}
              >
                <ResilientImage
                  src={portrait.src}
                  alt={portrait.title}
                  title={portrait.title}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${activeGrade.filterClass} ${
                    isFocused ? 'brightness-100' : 'brightness-80'
                  }`}
                  style={{objectPosition: portrait.objectPosition}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160822]/90 via-black/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p
                      className="text-xs font-semibold"
                      style={{color: portrait.accentHex}}
                    >
                      {portrait.chapterTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-white sm:text-2xl">
                      {portrait.title}
                    </h3>
                    {isFocused && (
                      <p className="mt-2 max-w-md text-xs leading-relaxed text-[#E2D4F0]">
                        {portrait.wardrobe} — {portrait.setting}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(portrait)}
                    aria-label={`Inspect ${portrait.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-[#EC4899] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 3: BENTO MOSAIC */}
      {stageMode === 'mosaic' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]">
          {PORTRAITS.map((portrait, idx) => {
            const isLead = idx === 3;
            const isTall = idx === 1;
            const spanClass = isLead
              ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2'
              : isTall
                ? 'lg:row-span-2'
                : 'lg:col-span-1 lg:row-span-1';
            const isBackdrop = portrait.id === activePortrait.id;

            return (
              <div
                key={portrait.id}
                className={`group relative min-h-[260px] overflow-hidden rounded-2xl border-2 bg-[#1B0A2B] transition-colors duration-200 lg:min-h-0 ${spanClass}`}
                style={{
                  borderColor: isBackdrop
                    ? portrait.accentHex
                    : 'rgba(255,255,255,0.14)',
                }}
              >
                <ResilientImage
                  src={portrait.src}
                  alt={portrait.title}
                  title={portrait.title}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${activeGrade.filterClass}`}
                  style={{objectPosition: portrait.objectPosition}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160822]/90 via-black/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div
                      className="flex items-center gap-2 font-mono text-[11px] tabular-nums"
                      style={{color: portrait.accentHex}}
                    >
                      <span>Frame {portrait.indexLabel}</span>
                      {isBackdrop && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Active Backdrop</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-0.5 truncate font-serif text-lg text-white">
                      {portrait.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectPortrait(portrait)}
                      title="Use as background"
                      aria-label={`Set ${portrait.title} as page background`}
                      className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#FBBF24] ${
                        isBackdrop
                          ? 'bg-[#FBBF24] text-[#160822]'
                          : 'border border-white/25 bg-black/55 text-white hover:bg-white/20'
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Backdrop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(portrait)}
                      aria-label={`Open ${portrait.title} fullscreen`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-black/55 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 4: BIRTHDAY REEL SLIDESHOW */}
      {stageMode === 'slideshow' && (
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#1B0A2B]/85 backdrop-blur-xl">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#12061D] lg:col-span-7 lg:aspect-auto lg:h-[520px]">
              {PORTRAITS.map((portrait) => {
                const isCurrent = portrait.id === activePortrait.id;
                return (
                  <div
                    key={portrait.id}
                    className="absolute inset-0 transition-opacity duration-1000"
                    style={{opacity: isCurrent ? 1 : 0}}
                  >
                    <ResilientImage
                      src={portrait.src}
                      alt={portrait.title}
                      title={portrait.title}
                      className={`h-full w-full object-cover ${
                        isPlaying ? 'animate-ken-burns' : ''
                      } ${activeGrade.filterClass}`}
                      style={{objectPosition: portrait.objectPosition}}
                    />
                  </div>
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-[#160822]/75 via-transparent to-transparent" />
            </div>

            <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
              <div>
                <div
                  className="flex items-center gap-2 text-xs font-semibold"
                  style={{color: activePortrait.accentHex}}
                >
                  <span className="font-mono tabular-nums">
                    {activePortrait.indexLabel} / 06
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePortrait.chapterTitle}</span>
                </div>
                <h3 className="mt-4 font-serif text-3xl text-white [text-wrap:balance]">
                  {activePortrait.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#E2D4F0]">
                  {activePortrait.poseNote}. {activePortrait.wardrobe}, set against {activePortrait.setting.toLowerCase()}.
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                <div className="flex items-center gap-2">
                  {PORTRAITS.map((portrait) => {
                    const current = portrait.id === activePortrait.id;
                    return (
                      <button
                        key={portrait.id}
                        type="button"
                        onClick={() => onSelectPortrait(portrait)}
                        aria-label={`Jump to frame ${portrait.indexLabel}`}
                        className="h-2 flex-1 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                        style={{
                          backgroundColor: current
                            ? portrait.accentHex
                            : 'rgba(255,255,255,0.18)',
                        }}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#F59E0B] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause Reel</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>Play Reel</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setIntervalMs((prev) => (prev === 4000 ? 7000 : 4000))
                      }
                      className="whitespace-nowrap shrink-0 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 font-mono text-xs tabular-nums text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                    >
                      {intervalMs / 1000}s Pace
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activePortrait)}
                    className="whitespace-nowrap shrink-0 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#FBBF24]"
                  >
                    Open Fullscreen
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
