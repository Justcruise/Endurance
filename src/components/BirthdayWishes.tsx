import {useEffect, useState} from 'react';
import {Gift, Heart, PartyPopper, Send, Trash2} from 'lucide-react';
import {PORTRAITS, type PortraitItem} from '../data/portraits';
import {ResilientImage} from './ResilientImage';

interface BirthdayWish {
  id: string;
  sender: string;
  message: string;
  portraitId: string;
  createdAt: string;
}

const WISHES_STORAGE_KEY = 'adebola-birthday-wishes-v1';

const DEFAULT_WISHES: BirthdayWish[] = [
  {
    id: 'wish-1',
    sender: 'With Love',
    message:
      'Happy Birthday in advance, Adebola Salami Fatimah! May tomorrow usher in a year overflowing with laughter, vibrant blessings, and unforgettable memories.',
    portraitId: 'portrait-4',
    createdAt: 'Dec 1',
  },
  {
    id: 'wish-2',
    sender: 'Your Celebration Circle',
    message:
      'Graceful, radiant, and effortlessly stylish—keep shining brighter every single year, Fatimah!',
    portraitId: 'portrait-2',
    createdAt: 'Dec 1',
  },
  {
    id: 'wish-3',
    sender: 'Warmest Regards',
    message:
      'Wishing you peace that settles deeply, joy that stays loud, and every dream blooming in full color.',
    portraitId: 'portrait-3',
    createdAt: 'Dec 1',
  },
];

interface BirthdayWishesProps {
  onCelebrate: () => void;
  onSelectPortrait: (portrait: PortraitItem) => void;
}

export function BirthdayWishes({
  onCelebrate,
  onSelectPortrait,
}: BirthdayWishesProps) {
  const [cardOpened, setCardOpened] = useState(false);
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [selectedPortraitId, setSelectedPortraitId] = useState(
    PORTRAITS[4].id,
  );
  const [wishes, setWishes] = useState<BirthdayWish[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_WISHES;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage errors
    }
  }, [wishes]);

  const handleOpenSurprise = () => {
    setCardOpened((prev) => {
      const next = !prev;
      if (next) onCelebrate();
      return next;
    });
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSender = sender.trim();
    const cleanMessage = message.trim();
    if (!cleanSender || !cleanMessage) return;

    const newWish: BirthdayWish = {
      id: `wish-${Date.now()}`,
      sender: cleanSender,
      message: cleanMessage,
      portraitId: selectedPortraitId,
      createdAt: 'Just now',
    };

    setWishes((prev) => [newWish, ...prev]);
    setSender('');
    setMessage('');
    onCelebrate();
  };

  const handleDeleteWish = (id: string) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="relative mx-auto max-w-[1200px] px-6 py-24 lg:px-8"
    >
      {/* Interactive Birthday Surprise Envelope / Reveal */}
      <div className="mb-20 overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#EC4899]/25 via-[#7E22CE]/30 to-[#F59E0B]/20 p-6 backdrop-blur-xl sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FDE68A]">
              <span>Tomorrow · December 2</span>
              <span aria-hidden="true">·</span>
              <span>Special Birthday Surprise</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl text-white sm:text-5xl [text-wrap:balance]">
              A Birthday Tribute for Adebola Salami Fatimah
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#F5EEFC]">
              Every portrait here was curated into a colorful celebration just for you—ready to shine ahead of your big day tomorrow.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleOpenSurprise}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-[#EC4899] via-[#D946EF] to-[#F59E0B] px-6 py-3 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
              >
                <Gift className="h-4 w-4" />
                <span>
                  {cardOpened ? 'Hide Birthday Card' : 'Open Birthday Surprise'}
                </span>
              </button>

              <button
                type="button"
                onClick={onCelebrate}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <PartyPopper className="h-4 w-4 text-[#FBBF24]" />
                <span>Launch Confetti</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            {cardOpened ? (
              <div className="rounded-2xl border border-[#FBBF24]/50 bg-[#1B0A2B]/85 p-6 shadow-2xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#EC4899]/60">
                    <ResilientImage
                      src={PORTRAITS[4].src}
                      alt="Adebola Salami Fatimah"
                      className="h-full w-full object-cover"
                      style={{objectPosition: PORTRAITS[4].objectPosition}}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#FBBF24]">
                      Happy Birthday Tomorrow!
                    </p>
                    <h3 className="font-serif text-2xl text-white">
                      Adebola Salami Fatimah
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F3E8FF]">
                  May your new age bring radiant health, effortless victories, boundless joy, and moments as unforgettable as every smile captured on this page. Here is to celebrating you in full color!
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#F9A8D4]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>December 2 Celebration Edition</span>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenSurprise}
                className="group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#FBBF24]/50 bg-[#1B0A2B]/65 p-8 text-center transition-colors hover:border-[#FBBF24] hover:bg-[#250E3B]/80 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#F59E0B] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Gift className="h-6 w-6" />
                </div>
                <p className="font-serif text-2xl text-white">
                  Tap to Unwrap Your Surprise Note
                </p>
                <p className="mt-1.5 text-xs text-[#E2D4F0]">
                  Reveals Adebola&apos;s birthday tribute &amp; confetti shower
                </p>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Birthday Wishes Guestbook Wall */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-2 text-xs font-semibold text-[#FBBF24]">
            Birthday Wishes Wall
          </p>
          <h2
            id="wishes-heading"
            className="font-serif text-3xl text-white sm:text-4xl [text-wrap:balance]"
          >
            Leave a Wish for Adebola
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#E2D4F0]">
            Add a birthday message below—choose one of her portraits as your card stamp and post directly to the celebration board.
          </p>

          <form
            onSubmit={handleAddWish}
            className="mt-6 space-y-4 rounded-2xl border border-white/15 bg-[#1B0A2B]/80 p-6 backdrop-blur-md"
          >
            <div>
              <label
                htmlFor="wish-sender"
                className="block text-xs font-medium text-[#E9D5FF]"
              >
                Your Name
              </label>
              <input
                id="wish-sender"
                type="text"
                maxLength={48}
                required
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="e.g., Sister Zainab"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#11061B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#8E7AA8] focus:border-[#EC4899] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="wish-message"
                className="block text-xs font-medium text-[#E9D5FF]"
              >
                Birthday Message
              </label>
              <textarea
                id="wish-message"
                rows={3}
                maxLength={240}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a joyful wish for Adebola Salami Fatimah..."
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#11061B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#8E7AA8] focus:border-[#EC4899] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#E9D5FF]">
                Choose Portrait Stamp
              </span>
              <div className="mt-2 grid grid-cols-6 gap-2">
                {PORTRAITS.map((portrait) => {
                  const chosen = portrait.id === selectedPortraitId;
                  return (
                    <button
                      key={portrait.id}
                      type="button"
                      onClick={() => setSelectedPortraitId(portrait.id)}
                      aria-label={`Select ${portrait.title} stamp`}
                      className={`aspect-square overflow-hidden rounded-lg border transition-all ${
                        chosen
                          ? 'scale-105 border-[#FBBF24] ring-2 ring-[#FBBF24]/50'
                          : 'border-white/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={portrait.src}
                        alt={portrait.title}
                        className="h-full w-full object-cover"
                        style={{objectPosition: portrait.objectPosition}}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#F59E0B] px-5 py-3 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Post Birthday Wish</span>
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-4 self-start sm:grid-cols-2 lg:col-span-7">
          {wishes.map((wish) => {
            const stamp =
              PORTRAITS.find((p) => p.id === wish.portraitId) || PORTRAITS[0];
            return (
              <article
                key={wish.id}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#1B0A2B]/80 p-5 backdrop-blur-md transition-colors hover:border-[#EC4899]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectPortrait(stamp)}
                      className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                      title="Set this portrait as background"
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/20">
                        <ResilientImage
                          src={stamp.src}
                          alt={stamp.title}
                          className="h-full w-full object-cover"
                          style={{objectPosition: stamp.objectPosition}}
                        />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-white">
                          {wish.sender}
                        </h3>
                        <p className="text-[11px] text-[#D8B4FE]">
                          {wish.createdAt}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteWish(wish.id)}
                      aria-label={`Remove wish from ${wish.sender}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B8A2D0] hover:bg-white/10 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#F5EEFC]">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#F9A8D4]">
                  <span>For Adebola Salami Fatimah</span>
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
