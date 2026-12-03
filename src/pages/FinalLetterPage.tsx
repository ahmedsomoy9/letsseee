import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RajnigandhaSprig, VintageEnvelope } from '../components/BotanicalMotifs';
import { AUDIO_TRACKS } from '../config/site';
import { useMusic } from '../context/MusicContext';

const FINAL_LETTER_PARAGRAPHS = [
  'I don’t really know how to fit everything I feel into a screen, but I wanted to try.',
  'First, I want to say something I should have shown you with far more care and steadiness.',
  'I’m sorry.',
  'I’m sorry for the times I’ve hurt you, for the moments I failed to truly understand where you were standing, and for the times my own impatience made your day heavier instead of softer.',
  'I know saying sorry doesn’t magically undo anything. Words can’t rewrite moments that stung, and I would never ask you to pretend they didn’t.',
  'I don’t expect you to forget everything just because I stayed up building a website or wrote you a long letter.',
  'I want to become someone who makes you feel genuinely safe, heard, respected, and cherished — not through grand speeches on a screen, but through the quiet, consistent things I choose to do every single day.',
  'You mean so much to me, Nivrity.',
  'I want you in my life. I want to share ordinary slow mornings with you, laugh over stupid inside jokes, build real memories, celebrate every quiet victory of yours, and stand calmly beside you whenever life gets loud or difficult.',
  'I’m not pretending I’m perfect. I’m not.',
  'I’m still learning, still growing, and still figuring out how to love you the way you actually deserve to be loved.',
  'But I want my actions — not just my promises — to show you that I’m serious about changing the habits that have hurt you.',
  'You don’t owe me an instant smile, an instant reply, or instant forgiveness. Take whatever time and space your heart needs.',
  'I just hope this tiny corner of the internet reminds you that someone out there thinks you are extraordinary.',
  'And if this silly little project brought even half a smile to your face today, then every minute spent making it was worth it.',
  'I love you, Nivrity.',
  'More than this website, more than these clumsy words, and more than I’ve ever been able to explain out loud.',
];

export function FinalLetterPage() {
  const [opened, setOpened] = useState(false);
  const { isPlaying, currentTrack, playTrack, togglePlay, setPreferredTrack } = useMusic();

  useEffect(() => {
    setPreferredTrack('letter');
  }, [setPreferredTrack]);

  const isLetterPlaying = isPlaying && currentTrack === 'letter';

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-16">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            key="final-envelope"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-2xl rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] px-6 py-14 sm:px-12 text-center shadow-[0_24px_65px_rgba(92,48,64,0.09)] overflow-hidden"
          >
            <RajnigandhaSprig className="pointer-events-none absolute -left-8 -bottom-6 w-40 opacity-50" />
            <RajnigandhaSprig flip className="pointer-events-none absolute -right-8 -top-6 w-40 opacity-45" />

            <div className="relative z-10">
              <p className="text-xs font-medium text-[#8F3D57]">
                Final Chapter · From the heart
              </p>
              <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#382128] text-balance">
                The Letter I Really Mean
              </h1>
              <p className="mt-3 mx-auto max-w-md text-sm sm:text-base text-[#6C4E57]">
                No jokes this time. Put on the soft piano if you’d like, and read at your own pace.
              </p>

              <div className="mt-10">
                <VintageEnvelope
                  isOpen={opened}
                  onOpen={() => setOpened(true)}
                  recipient="Dear Nivrity"
                  sealText="♥"
                  buttonLabel="Open the final letter"
                />
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    isLetterPlaying ? void togglePlay() : void playTrack('letter')
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2C8D1] bg-[#FBF7F2] px-4 py-2 text-xs font-medium text-[#6C4E57] hover:text-[#382128] transition-colors cursor-pointer"
                >
                  {isLetterPlaying ? <Pause className="w-3.5 h-3.5 text-[#B35672]" /> : <Play className="w-3.5 h-3.5 text-[#B35672]" />}
                  <span>
                    {isLetterPlaying
                      ? 'Pause emotional piano'
                      : `Play "${AUDIO_TRACKS.letter.title}"`}
                  </span>
                </button>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.div
            key="final-letter-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {/* Main Long Sincere Letter */}
            <article className="relative mx-auto max-w-2xl rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] px-6 py-10 sm:px-14 sm:py-16 shadow-[0_24px_75px_rgba(92,48,64,0.09)] overflow-hidden">
              <RajnigandhaSprig className="pointer-events-none absolute -right-10 -top-6 w-44 opacity-40" />
              <RajnigandhaSprig flip className="pointer-events-none absolute -left-10 top-1/2 w-36 opacity-25" />
              <RajnigandhaSprig className="pointer-events-none absolute -right-8 -bottom-8 w-44 opacity-35" />

              <div className="relative z-10">
                {/* Inline Music Control */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D7DD] pb-5">
                  <span className="text-xs font-medium text-[#8F3D57]">
                    The Letter I Really Mean
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      isLetterPlaying ? void togglePlay() : void playTrack('letter')
                    }
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E2C8D1] bg-[#FBF7F2] px-3.5 py-1.5 text-xs font-medium text-[#382128] hover:border-[#B35672] transition-colors cursor-pointer"
                  >
                    {isLetterPlaying ? (
                      <Pause className="w-3.5 h-3.5 text-[#B35672]" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-[#B35672]" />
                    )}
                    <span>
                      {isLetterPlaying ? 'Pause piano' : 'Listen while reading'}
                    </span>
                  </button>
                </div>

                <h1 className="mt-9 font-editorial italic text-4xl sm:text-5xl font-semibold text-[#382128]">
                  Dear Nivrity,
                </h1>

                <div className="mt-9 space-y-6 text-base sm:text-[17px] leading-[1.9] text-[#452A32]">
                  {FINAL_LETTER_PARAGRAPHS.map((para, index) => {
                    const isStandout =
                      para === "I'm sorry." ||
                      para === 'I’m sorry.' ||
                      para === 'You mean so much to me, Nivrity.' ||
                      para === 'I love you, Nivrity.';
                    return (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-30px' }}
                        transition={{ duration: 0.55 }}
                        className={
                          isStandout
                            ? 'font-editorial italic text-2xl sm:text-3xl font-semibold text-[#8F3D57] py-1'
                            : ''
                        }
                      >
                        {para}
                      </motion.p>
                    );
                  })}
                </div>

                <div className="mt-12 border-t border-[#E8D7DD] pt-8">
                  <p className="text-sm text-[#6C4E57]">Always wishing you happiness,</p>
                  <p className="mt-1 font-editorial italic text-3xl font-semibold text-[#382128]">
                    Your favourite idiot. ❤️
                  </p>
                </div>
              </div>
            </article>

            {/* Closing Screen */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-2xl rounded-3xl border border-[#E8D7DD] bg-gradient-to-b from-[#FAF0F3] to-[#FFFDF9] px-6 py-12 sm:px-12 text-center shadow-[0_16px_45px_rgba(92,48,64,0.06)]"
            >
              <p className="font-editorial text-2xl sm:text-3xl text-[#382128] leading-relaxed text-balance">
                Made with a little bit of stupidity, a lot of love, and entirely too much effort.
              </p>
              <p className="mt-3 font-editorial italic text-3xl sm:text-4xl font-semibold text-[#B35672]">
                For Nivrity. 💗
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#382128] hover:bg-[#52323C] px-7 py-3 text-sm font-medium text-[#FFFDF9] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Read everything again</span>
                </Link>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
