import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Music, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { SafePhotoFrame } from '../components/SafePhotoFrame';
import { PHOTO_ASSETS } from '../config/site';
import { useMusic } from '../context/MusicContext';

const TEARDROPS = [
  { left: '12%', delay: '0s', duration: '2.9s' },
  { left: '28%', delay: '0.8s', duration: '3.4s' },
  { left: '54%', delay: '1.5s', duration: '3.1s' },
  { left: '76%', delay: '0.4s', duration: '2.8s' },
  { left: '89%', delay: '1.9s', duration: '3.5s' },
];

export function CryingIncidentPage() {
  const { isPlaying, currentTrack, playTrack, togglePlay, setPreferredTrack } = useMusic();
  const [tissueGiven, setTissueGiven] = useState(false);

  useEffect(() => {
    setPreferredTrack('crying');
  }, [setPreferredTrack]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          to="/photos"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#6C4E57] hover:text-[#382128] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all 3 photos</span>
        </Link>

        <button
          type="button"
          onClick={() =>
            currentTrack === 'crying' && isPlaying ? void togglePlay() : void playTrack('crying')
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2C8D1] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#382128] hover:border-[#B35672] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#B35672]" />
          <span>
            {currentTrack === 'crying' && isPlaying
              ? 'Pause dramatic strings'
              : 'Play dramatic ballad'}
          </span>
        </button>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#DFD4E3] bg-gradient-to-b from-[#FAF7FC] to-[#FFFDF9] p-6 sm:p-10 shadow-[0_24px_60px_rgba(74,56,88,0.09)]"
      >
        {/* Subtle Comedic Teardrop Backdrop */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden" aria-hidden="true">
          {!tissueGiven &&
            TEARDROPS.map((drop, i) => (
              <div
                key={i}
                className="animate-tear absolute top-0"
                style={
                  {
                    left: drop.left,
                    '--tear-delay': drop.delay,
                    '--tear-duration': drop.duration,
                  } as React.CSSProperties
                }
              >
                <svg width="10" height="15" viewBox="0 0 12 18" fill="none">
                  <path
                    d="M6 1C8.5 5.5 11 9 11 12C11 14.8 8.8 17 6 17C3.2 17 1 14.8 1 12C1 9 3.5 5.5 6 1Z"
                    fill="#A5C9EA"
                    fillOpacity="0.45"
                  />
                </svg>
              </div>
            ))}
        </div>

        {/* Gazette Masthead */}
        <div className="relative z-10 border-b-2 border-[#382128]/15 pb-5 text-center">
          <p className="text-xs font-medium text-[#6C4E57]">
            Special Evening Dispatch · Exhibit C
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#382128] text-balance">
            {tissueGiven
              ? 'UPDATE: MAN RECEIVES VIRTUAL TISSUE, STILL MISSES HER'
              : 'BREAKING NEWS: MAN MISSES HIS GIRL'}
          </h1>
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Crying Photo */}
          <div className="lg:col-span-5">
            <SafePhotoFrame photo={PHOTO_ASSETS.crying} variant="feature" />
            <p className="mt-3 text-center text-xs text-[#6C4E57]">
              100% genuine tears (maybe 2% cartoon enhancement)
            </p>
          </div>

          {/* Right: Comedy into Sincerity */}
          <div className="lg:col-span-7 space-y-5 text-base text-[#452A32] leading-[1.78]">
            <p className="font-editorial italic text-2xl text-[#382128]">Dear Nivrity,</p>

            <p className="font-semibold text-[#8F3D57]">Breaking news!</p>

            <p>A certain idiot has been caught missing you again.</p>

            <div className="rounded-2xl border border-[#E5DCEB] bg-[#F4EFF8]/70 p-5">
              <p className="text-sm font-semibold text-[#382128] mb-3">
                Sources confirm that this individual:
              </p>
              <ul className="space-y-2 text-sm sm:text-base text-[#4B3442] list-disc pl-5">
                <li>Thinks about you randomly.</li>
                <li>Misses your conversations.</li>
                <li>Wants to tell you about every little thing.</li>
                <li>Is probably being dramatic right now.</li>
              </ul>
            </div>

            <p className="font-editorial italic text-2xl text-[#382128] pt-1">
              But jokes aside...
            </p>

            <p>I miss having those little moments with you.</p>

            <p>
              And I never want you to feel like your feelings don’t matter to me.
            </p>

            <p className="font-medium text-[#382128]">
              You deserve patience, kindness, understanding and genuine effort.
            </p>

            <p>And that’s something I want to keep learning to give you.</p>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => setTissueGiven((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D8C6DF] bg-[#F5EFF8] hover:bg-[#ECE2F2] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#523A61] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {tissueGiven
                    ? 'Virtual tissue delivered (Tap to reset drama)'
                    : 'Hand him a virtual tissue 🧻'}
                </span>
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E5DCEB] flex items-center justify-between">
              <Link
                to="/photos/kiss"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[#6C4E57] hover:text-[#382128] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </Link>
              <Link
                to="/surprise"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B35672] hover:bg-[#9D4560] px-6 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors"
              >
                <span>Next: One little surprise</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
