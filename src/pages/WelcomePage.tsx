import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Music, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RajnigandhaSprig, VintageEnvelope } from '../components/BotanicalMotifs';
import { useMusic } from '../context/MusicContext';

const LETTER_PARAGRAPHS = [
  'First of all, please don’t be mad at me for the next few minutes. I know I haven’t always been the easiest person to deal with. I know I’ve messed things up, and I know there have been moments when I made you feel things you never deserved to feel.',
  'And no, I’m not here with another 500-page explanation of why I’m annoying. Although, honestly, I probably deserve a whole documentary at this point.',
  'I just wanted to make something for you.',
  'Something a little silly, something sweet, something that might make you smile even just for a quiet second.',
  'I know you have your heavy days too. You don’t always have to be happy, and you definitely don’t ever have to pretend you’re okay just to make me comfortable.',
  'I just want you to know that you matter. A LOT.',
  'So take a small break, get comfortable, and scroll through this ridiculous little corner of the internet made by your favourite professional headache.',
  'And please remember: you are loved. More than this website could ever properly explain.',
];

export function WelcomePage() {
  const [opened, setOpened] = useState(false);
  const { isPlaying, togglePlay, setPreferredTrack } = useMusic();

  useEffect(() => {
    setPreferredTrack('welcome');
  }, [setPreferredTrack]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            key="envelope-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-2xl rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9]/90 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_rgba(92,48,64,0.08)] overflow-hidden"
          >
            <RajnigandhaSprig className="pointer-events-none absolute -left-8 -bottom-6 w-36 sm:w-44 opacity-55" />
            <RajnigandhaSprig flip className="pointer-events-none absolute -right-8 -top-6 w-36 sm:w-44 opacity-45" />

            <div className="relative z-10">
              <p className="text-xs font-medium tracking-wide text-[#8F3D57]">
                Chapter 01 · A quiet little delivery
              </p>
              <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#382128] text-balance">
                A Little World Made For Nivrity
              </h1>
              <p className="mt-3 mx-auto max-w-md text-sm sm:text-base text-[#6C4E57] leading-relaxed">
                Take a breath, get comfortable, and open this whenever you’re ready.
              </p>

              <div className="mt-10">
                <VintageEnvelope
                  isOpen={opened}
                  onOpen={() => setOpened(true)}
                  recipient="For Nivrity"
                  sealText="N"
                  buttonLabel="Open your little surprise"
                />
              </div>

              <div className="mt-8 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => void togglePlay()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2C8D1] bg-[#FBF7F2] px-4 py-2 text-xs font-medium text-[#6C4E57] hover:text-[#382128] hover:border-[#B35672] transition-colors cursor-pointer"
                >
                  <Music className="w-3.5 h-3.5 text-[#B35672]" />
                  <span>{isPlaying ? 'Pause background melody' : 'Play gentle music first'}</span>
                </button>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.article
            key="letter-stage"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-2xl rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] px-6 py-10 sm:px-14 sm:py-16 shadow-[0_24px_70px_rgba(92,48,64,0.09)] overflow-hidden"
          >
            <RajnigandhaSprig className="pointer-events-none absolute -right-10 -top-6 w-40 opacity-35" />
            <RajnigandhaSprig flip className="pointer-events-none absolute -left-10 -bottom-8 w-40 opacity-30" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D7DD] pb-5">
                <span className="text-xs font-medium text-[#8F3D57]">
                  Chapter 01 · The Welcome Letter
                </span>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-[#6C4E57] hover:text-[#382128] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Fold envelope</span>
                </button>
              </div>

              <h1 className="mt-8 font-editorial italic text-4xl sm:text-5xl font-semibold text-[#382128]">
                Hey, Nivrity. 💗
              </h1>

              <div className="mt-8 space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#452A32]">
                {LETTER_PARAGRAPHS.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25) }}
                    className={
                      index === 2 || index === 5
                        ? 'font-editorial italic text-2xl sm:text-[26px] leading-snug text-[#8F3D57] py-1'
                        : ''
                    }
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-10 border-t border-[#E8D7DD] pt-7"
              >
                <p className="text-sm text-[#6C4E57]">With love,</p>
                <p className="mt-1 font-editorial italic text-2xl sm:text-3xl font-semibold text-[#382128]">
                  Your favourite idiot.
                </p>
              </motion.div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#F8EAEF]/75 border border-[#E8D7DD] p-5">
                <div>
                  <p className="text-sm font-semibold text-[#382128]">Ready for the next part?</p>
                  <p className="text-xs text-[#6C4E57] mt-0.5">
                    Three completely unedited, slightly embarrassing exhibits await.
                  </p>
                </div>
                <Link
                  to="/photos"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B35672] hover:bg-[#9D4560] px-6 py-3 text-sm font-medium text-[#FFFDF9] shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>See the 3 photos</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
