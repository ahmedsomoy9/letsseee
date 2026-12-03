import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SafePhotoFrame } from '../components/SafePhotoFrame';
import { PHOTO_ASSETS } from '../config/site';
import { useMusic } from '../context/MusicContext';

const PHOTO_CARDS = [
  {
    id: 'begging',
    chapter: 'Incident 01 · Formal Petition',
    to: '/photos/begging',
    photo: PHOTO_ASSETS.begging,
    heading: 'PLEASE ACCEPT THIS FORMAL REQUEST 😭',
    description: 'A very serious application for one smile from Nivrity.',
    cta: 'Open the petition',
  },
  {
    id: 'kiss',
    chapter: 'Incident 02 · Exhibit B',
    to: '/photos/kiss',
    photo: PHOTO_ASSETS.kiss,
    heading: "THE REASON I'M THIS DOWN BAD",
    description: 'Scientific evidence that I have absolutely no chill.',
    cta: 'Inspect the evidence',
  },
  {
    id: 'crying',
    chapter: 'Incident 03 · Breaking News',
    to: '/photos/crying',
    photo: PHOTO_ASSETS.crying,
    heading: 'BREAKING NEWS: MAN MISSES HIS GIRL',
    description: 'Local idiot caught being dramatically emotional.',
    cta: 'Read the full report',
  },
];

export function PhotosHubPage() {
  const { setPreferredTrack } = useMusic();

  useEffect(() => {
    setPreferredTrack('welcome');
  }, [setPreferredTrack]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16">
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl"
      >
        <p className="text-xs font-medium text-[#8F3D57]">
          Chapter 02 · Photographic Evidence
        </p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#382128] text-balance">
          Three Ridiculous Incidents
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6C4E57] leading-relaxed">
          Tap any photograph below to open its official file. Zero filters removed, zero dignity spared.
        </p>
      </motion.header>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {PHOTO_CARDS.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={card.to}
              className="group flex h-full flex-col rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] p-5 shadow-[0_12px_34px_rgba(92,48,64,0.06)] hover:border-[#C98DA0] hover:shadow-[0_18px_42px_rgba(143,61,87,0.12)] transition-all"
            >
              <p className="text-xs font-medium text-[#8F3D57] mb-3">{card.chapter}</p>

              <SafePhotoFrame photo={card.photo} variant="card" />

              <div className="mt-5 flex-1 flex flex-col">
                <h2 className="font-editorial text-2xl font-semibold leading-snug text-[#382128] group-hover:text-[#8F3D57] transition-colors">
                  {card.heading}
                </h2>
                <p className="mt-2 text-sm text-[#6C4E57] leading-relaxed flex-1">
                  {card.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F0E3E8] flex items-center justify-between text-sm font-medium text-[#B35672]">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#E8D7DD] bg-[#FFFDF9]/90 px-6 py-5">
        <p className="text-sm text-[#6C4E57]">
          Finished inspecting all three exhibits? There’s a small interactive surprise next.
        </p>
        <Link
          to="/surprise"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#382128] hover:bg-[#52323C] px-6 py-3 text-sm font-medium text-[#FFFDF9] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Continue to the surprise</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
