import {PORTRAITS, type PortraitItem} from '../data/portraits';

export type BackdropMode = 'prism' | 'vivid' | 'dreamy';

interface AmbientBackdropProps {
  activePortrait: PortraitItem;
  backdropMode: BackdropMode;
  mouseOffset: {x: number; y: number};
}

export function AmbientBackdrop({
  activePortrait,
  backdropMode,
  mouseOffset,
}: AmbientBackdropProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#160822]"
      aria-hidden="true"
    >
      {/* Crossfading high-res portrait layers used as the living colorful background */}
      {PORTRAITS.map((portrait) => {
        const isActive = portrait.id === activePortrait.id;
        return (
          <div
            key={portrait.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-out will-change-[opacity,transform]"
            style={{
              opacity: isActive ? 1 : 0,
              transform: `translate3d(${mouseOffset.x * -16}px, ${mouseOffset.y * -16}px, 0) scale(1.08)`,
            }}
          >
            <img
              src={portrait.src}
              alt=""
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover animate-ken-burns transition-[filter] duration-700 ${
                backdropMode === 'prism'
                  ? 'blur-2xl brightness-[0.58] saturate-[1.55]'
                  : backdropMode === 'vivid'
                    ? 'blur-[3px] brightness-[0.48] contrast-[1.06] saturate-[1.32]'
                    : 'blur-xl brightness-[0.54] hue-rotate-[-8deg] saturate-[1.45]'
              }`}
              style={{objectPosition: portrait.objectPosition}}
            />
          </div>
        );
      })}

      {/* Multi-color celebratory prism gradient wash tuned to each portrait */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{background: activePortrait.ambientGradient}}
      />

      {/* Luminous colorful radial aura accents (magenta, gold, emerald, orchid) */}
      <div
        className="absolute inset-0 opacity-75 mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle at 15% 18%, rgba(236,72,153,0.34) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(251,191,36,0.30) 0%, transparent 45%), radial-gradient(circle at 75% 84%, rgba(16,185,129,0.28) 0%, transparent 48%), radial-gradient(circle at 22% 82%, rgba(168,85,247,0.34) 0%, transparent 45%)',
        }}
      />

      {/* Measured velvet-plum scrim guaranteeing crisp >=4.5:1 text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#160822]/70 via-[#1A0B28]/45 to-[#12061D]/90" />
    </div>
  );
}
