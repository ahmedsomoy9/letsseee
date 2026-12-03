import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { RajnigandhaSprig } from '../components/BotanicalMotifs';
import { SafePhotoFrame } from '../components/SafePhotoFrame';
import { AUDIO_TRACKS, PHOTO_ASSETS } from '../config/site';
import { useMusic } from '../context/MusicContext';

export function KissIncidentPage() {
  const { isPlaying, currentTrack, playTrack, togglePlay, setPreferredTrack } = useMusic();
  const [eyerollCount, setEyerollCount] = useState(0);

  useEffect(() => {
    setPreferredTrack('kiss');
  }, [setPreferredTrack]);

  const isKissMusicPlaying = isPlaying && currentTrack === 'kiss';

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-14">
      <div className="flex items-center justify-between gap-4 mb-6">
        <Link
          to="/photos"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#6C4E57] hover:text-[#382128] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all 3 photos</span>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#E8D7DD] bg-gradient-to-br from-[#FFFDF9] via-[#FCF4F7] to-[#F5EFF9] p-6 sm:p-10 shadow-[0_24px_60px_rgba(92,48,64,0.08)]"
      >
        <RajnigandhaSprig className="pointer-events-none absolute -right-10 -bottom-8 w-44 opacity-40" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Kiss Photo + Gentle Music Card */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <SafePhotoFrame photo={PHOTO_ASSETS.kiss} variant="feature" />
            </motion.div>

            {/* Dedicated Gentle Music Player */}
            <div className="rounded-2xl border border-[#E8D7DD] bg-[#FFFDF9]/90 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#8F3D57]">Gentle soundtrack</p>
                <p className="font-editorial text-lg font-semibold text-[#382128] truncate">
                  {AUDIO_TRACKS.kiss.title}
                </p>
                <p className="text-xs text-[#6C4E57] truncate">{AUDIO_TRACKS.kiss.mood}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  isKissMusicPlaying ? void togglePlay() : void playTrack('kiss')
                }
                aria-label={isKissMusicPlaying ? 'Pause romantic music' : 'Play romantic music'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#B35672] hover:bg-[#9D4560] text-[#FFFDF9] transition-colors cursor-pointer shrink-0"
              >
                {isKissMusicPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Romantic & Playful Note */}
          <div className="lg:col-span-7">
            <div className="border-b border-[#E8D7DD] pb-4">
              <p className="text-xs font-medium text-[#8F3D57]">
                Exhibit B · Zero Chill Detected
              </p>
              <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#382128] text-balance">
                THE REASON I’M THIS DOWN BAD
              </h1>
            </div>

            <div className="mt-6 space-y-4 text-base text-[#452A32] leading-[1.78]">
              <p className="font-editorial italic text-2xl text-[#8F3D57]">Okay, listen.</p>

              <p>
                If loving you was a full-time job, I’d probably still ask for overtime.
              </p>

              <p>
                There’s something about you that makes ordinary moments feel special.
              </p>

              <p>
                Your little habits, your expressions, your random conversations, and all those tiny things that make you YOU.
              </p>

              <p>
                I don’t think you understand how much happiness you bring into my life.
              </p>

              <p>
                And yes, I admit it.
              </p>

              <p className="font-medium text-[#382128]">
                I’m ridiculously, embarrassingly, unnecessarily fond of you.
              </p>

              <p>
                Don’t let this information get to your head.
              </p>

              <p className="italic text-[#6C4E57]">
                Actually, too late. It probably already has.
              </p>
            </div>

            {/* Playful interactive reaction */}
            <div className="mt-8 rounded-2xl border border-[#E8D7DD] bg-[#FFFDF9]/80 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#6C4E57]">
                {eyerollCount === 0 ? (
                  <span>Caught smiling or rolling your eyes at this?</span>
                ) : (
                  <span className="font-medium text-[#8F3D57]">
                    {eyerollCount === 1
                      ? '1 affectionate eyeroll logged. Worth it.'
                      : `${eyerollCount} affectionate eyerolls logged. Still zero regrets.`}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setEyerollCount((c) => c + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DFC2CC] bg-[#F8EAEF] hover:bg-[#F2DCE4] px-4 py-2 text-xs font-medium text-[#8F3D57] transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Log an eyeroll / smile</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E8D7DD] flex items-center justify-between">
              <Link
                to="/photos/begging"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[#6C4E57] hover:text-[#382128] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </Link>
              <Link
                to="/photos/crying"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#8F3D57] hover:text-[#382128] transition-colors"
              >
                <span>Next incident: Breaking News</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
