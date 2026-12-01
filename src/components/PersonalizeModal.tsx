import {useState} from 'react';
import {RotateCcw, X} from 'lucide-react';

export interface SiteIdentity {
  displayName: string;
  tagline: string;
  dedication: string;
}

export const DEFAULT_IDENTITY: SiteIdentity = {
  displayName: 'Adebola Salami Fatimah',
  tagline: 'Happy Birthday in Advance, Queen of Grace & Color',
  dedication:
    'Celebrating Adebola Salami Fatimah ahead of tomorrow’s special day—radiant poise, unforgettable smiles, and a new year overflowing with joy and bright blessings.',
};

interface PersonalizeModalProps {
  isOpen: boolean;
  identity: SiteIdentity;
  onSave: (next: SiteIdentity) => void;
  onClose: () => void;
}

export function PersonalizeModal({
  isOpen,
  identity,
  onSave,
  onClose,
}: PersonalizeModalProps) {
  const [name, setName] = useState(identity.displayName);
  const [tagline, setTagline] = useState(identity.tagline);
  const [dedication, setDedication] = useState(identity.dedication);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      displayName: name.trim() || DEFAULT_IDENTITY.displayName,
      tagline: tagline.trim() || DEFAULT_IDENTITY.tagline,
      dedication: dedication.trim() || DEFAULT_IDENTITY.dedication,
    });
    onClose();
  };

  const handleReset = () => {
    setName(DEFAULT_IDENTITY.displayName);
    setTagline(DEFAULT_IDENTITY.tagline);
    setDedication(DEFAULT_IDENTITY.dedication);
    onSave(DEFAULT_IDENTITY);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10051A]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalize-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-white/20 bg-[#1B0A2B] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
          <div>
            <h2
              id="personalize-title"
              className="font-serif text-2xl text-white"
            >
              Customize Birthday Message
            </h2>
            <p className="mt-1 text-xs text-[#D8B4FE]">
              Edit the celebrant’s headline or birthday tribute saved in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalization dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-[#E2D4F0] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="person-name"
              className="block text-xs font-medium text-[#E9D5FF]"
            >
              Celebrant Name
            </label>
            <input
              id="person-name"
              type="text"
              maxLength={48}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#11061B] px-3.5 py-2.5 text-sm text-white focus:border-[#EC4899] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="person-tagline"
              className="block text-xs font-medium text-[#E9D5FF]"
            >
              Birthday Headline
            </label>
            <input
              id="person-tagline"
              type="text"
              maxLength={90}
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#11061B] px-3.5 py-2.5 text-sm text-white focus:border-[#EC4899] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="person-dedication"
              className="block text-xs font-medium text-[#E9D5FF]"
            >
              Birthday Tribute Note
            </label>
            <textarea
              id="person-dedication"
              rows={3}
              maxLength={240}
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#11061B] px-3.5 py-2.5 text-sm text-white focus:border-[#EC4899] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-[#E2D4F0] hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Default</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium text-[#E2D4F0] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="whitespace-nowrap rounded-xl bg-gradient-to-r from-[#EC4899] to-[#F59E0B] px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
              >
                Save Tribute
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
