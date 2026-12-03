import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Music, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SafePhotoFrame } from '../components/SafePhotoFrame';
import { PHOTO_ASSETS } from '../config/site';
import { useMusic } from '../context/MusicContext';

const CONFETTI_PIECES = [
  { x: '-110px', y: '-90px', rotate: -45, color: '#B35672' },
  { x: '-70px', y: '-120px', rotate: 30, color: '#E8B4C4' },
  { x: '-25px', y: '-130px', rotate: -20, color: '#C6A4DF' },
  { x: '25px', y: '-130px', rotate: 40, color: '#E9C58E' },
  { x: '75px', y: '-115px', rotate: -35, color: '#B35672' },
  { x: '115px', y: '-85px', rotate: 55, color: '#E8B4C4' },
  { x: '-90px', y: '-40px', rotate: 25, color: '#C6A4DF' },
  { x: '95px', y: '-45px', rotate: -50, color: '#E9C58E' },
];

export function BeggingIncidentPage() {
  const { isPlaying, currentTrack, playTrack, togglePlay, setPreferredTrack } = useMusic();
  const [smileGranted, setSmileGranted] = useState(() => {
    try {
      return sessionStorage.getItem('nivrity_smile_granted') === 'true';
    } catch {
      return false;
    }
  });
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setPreferredTrack('begging');
  }, [setPreferredTrack]);

  const handleGrantSmile = () => {
    setSmileGranted(true);
    setBurstKey((prev) => prev + 1);
    try {
      sessionStorage.setItem('nivrity_smile_granted', 'true');
    } catch {
      // ignore storage failure
    }
  };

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
            currentTrack === 'begging' && isPlaying ? void togglePlay() : void playTrack('begging')
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2C8D1] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#382128] hover:border-[#B35672] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#B35672]" />
          <span>
            {currentTrack === 'begging' && isPlaying
              ? 'Pause courtroom waltz'
              : 'Play funny begging theme'}
          </span>
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] p-6 sm:p-10 shadow-[0_24px_60px_rgba(92,48,64,0.08)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Actual Photo */}
          <div className="lg:col-span-5">
            <motion.div
              animate={{ rotate: [0, -0.7, 0.7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <SafePhotoFrame photo={PHOTO_ASSETS.begging} variant="feature" />
            </motion.div>
            <p className="mt-3 text-center text-xs text-[#6C4E57]">
              Exhibit A · Actual footage of the applicant on his best behaviour
            </p>
          </div>

          {/* Right: Dramatic Legal Petition */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="border-b border-[#E8D7DD] pb-4">
              <p className="text-xs font-medium text-[#8F3D57]">
                Case No. 01 · Official Court of Nivrity
              </p>
              <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#382128] text-balance">
                PLEASE ACCEPT THIS FORMAL REQUEST 😭
              </h1>
            </div>

            <div className="mt-6 space-y-4 text-base text-[#452A32] leading-relaxed">
              <p className="font-semibold tracking-wide text-[#8F3D57] text-sm">
                YOUR HONOUR, PLEASE LISTEN.
              </p>

              <p>
                I know I’ve messed up.
                <br />
                I know I’ve been a professional headache.
                <br />
                I know sometimes I make things unnecessarily difficult.
              </p>

              <p className="font-editorial italic text-2xl sm:text-3xl font-semibold text-[#382128] py-1">
                BUT PLEASE.
              </p>

              <p>Can we have at least one tiny smile today?</p>

              <p>
                I’m not asking you to forget anything or pretend everything is perfect.
              </p>

              <p>
                I’m just submitting this application to remind you that you mean a ridiculous amount to me.
              </p>
            </div>

            {/* Live Application Status */}
            <div className="mt-7 rounded-2xl border border-[#E8D7DD] bg-[#FBF7F2] p-4 sm:p-5 space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#6C4E57]">Application status:</span>
                <span
                  className={`font-semibold ${
                    smileGranted ? 'text-[#2E6B4E]' : 'text-[#B35672]'
                  }`}
                >
                  {smileGranted
                    ? 'APPROVED — ONE SMILE RECEIVED'
                    : 'STILL WAITING FOR ONE SMILE.'}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE2E7] pt-2">
                <span className="text-[#6C4E57]">Applicant:</span>
                <span className="font-medium text-[#382128]">Your favourite idiot.</span>
              </div>
            </div>

            {/* Interactive Celebration Trigger */}
            <div className="relative mt-7 flex flex-col items-start">
              <AnimatePresence>
                {burstKey > 0 && (
                  <div
                    key={burstKey}
                    className="pointer-events-none absolute left-28 top-2 z-20"
                    aria-hidden="true"
                  >
                    {CONFETTI_PIECES.map((piece, i) => (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                        animate={{
                          x: piece.x,
                          y: piece.y,
                          opacity: 0,
                          rotate: piece.rotate,
                          scale: 1.25,
                        }}
                        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: piece.color }}
                      />
                    ))}
                  </div>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={handleGrantSmile}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B35672] hover:bg-[#9D4560] px-6 py-3 text-sm sm:text-base font-medium text-[#FFFDF9] shadow-[0_10px_26px_rgba(179,86,114,0.28)] transition-colors cursor-pointer"
              >
                {smileGranted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Okay, this idiot deserves a smile 😂 (Tap to celebrate again)</span>
                  </>
                ) : (
                  <span>Okay, this idiot deserves a smile 😂</span>
                )}
              </motion.button>

              <AnimatePresence>
                {smileGranted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-5 w-full rounded-2xl border border-[#CFE4D8] bg-[#F2F9F5] p-4 text-sm text-[#264D3B] flex items-start gap-3"
                  >
                    <Sparkles className="w-5 h-5 text-[#3B8260] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Case closed — thank you for smiling!</p>
                      <p className="mt-0.5 text-xs text-[#3B6651]">
                        The applicant is currently doing a tiny victory dance and promising to behave slightly better.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E8D7DD] flex justify-end">
              <Link
                to="/photos/kiss"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#8F3D57] hover:text-[#382128] transition-colors"
              >
                <span>Next incident: Exhibit B</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
