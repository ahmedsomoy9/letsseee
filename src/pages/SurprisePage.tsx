import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RajnigandhaSprig } from '../components/BotanicalMotifs';
import { useMusic } from '../context/MusicContext';

interface QuestionItem {
  id: string;
  question: string;
  answer: string;
  footnote: string;
}

const QUESTIONS: QuestionItem[] = [
  {
    id: 'mean',
    question: 'Do you know how much you mean to me?',
    answer:
      "Unfortunately, the measurement system broke. There isn't enough space to calculate it.",
    footnote: 'Engineers have given up. Please accept this as an approximation.',
  },
  {
    id: 'special',
    question: "Are you aware that you're ridiculously special?",
    answer:
      "YES. And if you didn't know, this website is officially your reminder.",
    footnote: 'Bookmark-worthy fact, verified daily.',
  },
  {
    id: 'annoying',
    question: 'Should I stop being annoying?',
    answer:
      'Absolutely not. I have a lifetime subscription to annoying you. 😂',
    footnote: 'Non-refundable. Comes with extra patience whenever you need it.',
  },
];

export function SurprisePage() {
  const { setPreferredTrack } = useMusic();
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPreferredTrack('welcome');
  }, [setPreferredTrack]);

  const toggleQuestion = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openedCount = Object.values(revealedIds).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] p-6 sm:p-12 shadow-[0_24px_60px_rgba(92,48,64,0.08)]"
      >
        <RajnigandhaSprig className="pointer-events-none absolute -right-8 -top-8 w-36 opacity-40" />

        <div className="relative z-10">
          <p className="text-xs font-medium text-[#8F3D57]">
            Chapter 03 · Quick Reality Check
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#382128] text-balance">
            ONE LAST THING BEFORE YOU GO...
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6C4E57]">
            Tap each question below. ({openedCount} of {QUESTIONS.length} opened)
          </p>

          <div className="mt-8 space-y-4">
            {QUESTIONS.map((item, idx) => {
              const isOpen = !!revealedIds[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E8D7DD] bg-[#FBF7F2]/85 overflow-hidden transition-colors hover:border-[#D4AEBC]"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-medium text-sm sm:text-base text-[#382128]">
                      <span className="mr-2 font-editorial italic text-lg text-[#B35672]">
                        0{idx + 1}.
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8F3D57] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E8D7DD] bg-[#FFFDF9] px-5 py-5">
                          <div className="flex items-start gap-3">
                            <Sparkles className="w-4 h-4 text-[#B35672] shrink-0 mt-1" />
                            <div>
                              <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#8F3D57] leading-snug">
                                {item.answer}
                              </p>
                              <p className="mt-2 text-xs text-[#6C4E57]">{item.footnote}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-10 border-t border-[#E8D7DD] pt-8 text-center">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#382128]">
              Okay, now there’s something I really want you to read.
            </p>
            <div className="mt-6">
              <Link
                to="/letter"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B35672] hover:bg-[#9D4560] px-8 py-3.5 text-sm sm:text-base font-medium text-[#FFFDF9] shadow-[0_12px_30px_rgba(179,86,114,0.28)] transition-colors"
              >
                <span>One last letter</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
