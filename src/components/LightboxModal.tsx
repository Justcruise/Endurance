import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, Image as ImageIcon, X} from 'lucide-react';
import {
  COLOR_GRADES,
  PORTRAITS,
  type ColorGradeId,
  type PortraitItem,
} from '../data/portraits';
import {ResilientImage} from './ResilientImage';

interface LightboxModalProps {
  portrait: PortraitItem | null;
  activeBackdropId: string;
  colorGrade: ColorGradeId;
  onChangeColorGrade: (grade: ColorGradeId) => void;
  onSelectPortrait: (portrait: PortraitItem) => void;
  onPinBackdrop: (portrait: PortraitItem) => void;
  onClose: () => void;
}

export function LightboxModal({
  portrait,
  activeBackdropId,
  colorGrade,
  onChangeColorGrade,
  onSelectPortrait,
  onPinBackdrop,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!portrait) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = PORTRAITS.findIndex((p) => p.id === portrait.id);
        onSelectPortrait(PORTRAITS[(idx + 1) % PORTRAITS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = PORTRAITS.findIndex((p) => p.id === portrait.id);
        onSelectPortrait(
          PORTRAITS[(idx - 1 + PORTRAITS.length) % PORTRAITS.length],
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [portrait, onClose, onSelectPortrait]);

  if (!portrait) return null;

  const currentIdx = PORTRAITS.findIndex((p) => p.id === portrait.id);
  const activeGrade =
    COLOR_GRADES.find((g) => g.id === colorGrade) || COLOR_GRADES[0];
  const isPinned = portrait.id === activeBackdropId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10051A]/90 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Portrait lightbox: ${portrait.title}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#1B0A2B] shadow-2xl lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/60 text-white transition-colors hover:bg-white hover:text-[#160822] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div
          className="relative flex items-center justify-center p-4 lg:col-span-7 lg:p-8"
          style={{background: portrait.ambientGradient}}
        >
          <div className="relative aspect-[4/5] max-h-[65vh] w-auto overflow-hidden rounded-2xl border-2 border-white/25 shadow-2xl">
            <ResilientImage
              src={portrait.src}
              alt={portrait.title}
              title={portrait.title}
              className={`h-full w-full object-cover ${activeGrade.filterClass}`}
              style={{objectPosition: portrait.objectPosition}}
            />
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectPortrait(
                PORTRAITS[
                  (currentIdx - 1 + PORTRAITS.length) % PORTRAITS.length
                ],
              )
            }
            aria-label="Previous frame"
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/25 bg-black/55 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              onSelectPortrait(PORTRAITS[(currentIdx + 1) % PORTRAITS.length])
            }
            aria-label="Next frame"
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/25 bg-black/55 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
          <div>
            <div
              className="flex items-center gap-2 font-mono text-xs tabular-nums"
              style={{color: portrait.accentHex}}
            >
              <span>Frame {portrait.indexLabel} / 06</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans font-semibold">
                {portrait.chapterTitle}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-3xl text-white [text-wrap:balance]">
              {portrait.title}
            </h3>

            <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#C4B5FD]">
                  Wardrobe
                </dt>
                <dd className="mt-1 text-[#FAF5FF]">{portrait.wardrobe}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#C4B5FD]">Setting</dt>
                <dd className="mt-1 text-[#FAF5FF]">{portrait.setting}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#C4B5FD]">
                  Birthday Highlight
                </dt>
                <dd className="mt-1 text-[#FAF5FF]">{portrait.poseNote}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="mb-2.5 text-xs font-medium text-[#C4B5FD]">
                Preview Color Vibe
              </p>
              <div className="flex flex-wrap gap-1.5">
                {COLOR_GRADES.map((grade) => {
                  const selected = grade.id === colorGrade;
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      onClick={() => onChangeColorGrade(grade.id)}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-white text-[#1B0A2B]'
                          : 'bg-white/10 text-[#F3E8FF] hover:bg-white/20'
                      }`}
                    >
                      {grade.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
            <button
              type="button"
              onClick={() => onPinBackdrop(portrait)}
              className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#FBBF24] ${
                isPinned
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#F59E0B] text-white'
                  : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              <span>
                {isPinned ? 'Active Page Background' : 'Set as Page Background'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
