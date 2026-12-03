import React from 'react';
import { motion } from 'motion/react';

export function RajnigandhaSprig({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Delicate curved stem */}
      <path
        d="M90 250 C88 200, 96 155, 84 105 C76 72, 82 40, 92 16"
        stroke="#7D8E78"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Slender tuberose leaves */}
      <path
        d="M89 235 C65 215, 45 192, 34 166 C56 184, 74 205, 89 224"
        fill="#E5ECE2"
        stroke="#7D8E78"
        strokeWidth="1.1"
      />
      <path
        d="M90 220 C115 200, 134 176, 142 150 C122 170, 105 192, 90 212"
        fill="#E5ECE2"
        stroke="#7D8E78"
        strokeWidth="1.1"
      />

      {/* Lower left blossom */}
      <g transform="translate(58 148) rotate(-28)">
        <path d="M0 0 C-7 -12, -14 -20, 0 -24 C14 -20, 7 -12, 0 0Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C-12 -7, -20 -14, -24 0 C-20 14, -12 7, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C12 -7, 20 -14, 24 0 C20 14, 12 7, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C-7 12, -14 20, 0 24 C14 20, 7 12, 0 0Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />
        <circle cx="0" cy="0" r="3" fill="#E8C690" />
      </g>

      {/* Mid right blossom */}
      <g transform="translate(114 114) rotate(24)">
        <path d="M0 0 C-6 -11, -12 -18, 0 -22 C12 -18, 6 -11, 0 0Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C-11 -6, -18 -12, -22 0 C-18 12, -11 6, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C11 -6, 18 -12, 22 0 C18 12, 11 6, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C-6 11, -12 18, 0 22 C12 18, 6 11, 0 0Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />
        <circle cx="0" cy="0" r="2.8" fill="#E8C690" />
      </g>

      {/* Upper left blossom */}
      <g transform="translate(68 74) rotate(-15)">
        <path d="M0 0 C-5 -9, -10 -15, 0 -18 C10 -15, 5 -9, 0 0Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C-9 -5, -15 -10, -18 0 C-15 10, -9 5, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <path d="M0 0 C9 -5, 15 -10, 18 0 C15 10, 9 5, 0 0Z" fill="#FFF8FA" stroke="#C99CA8" strokeWidth="1" />
        <circle cx="0" cy="0" r="2.4" fill="#E8C690" />
      </g>

      {/* Top tender buds */}
      <path d="M89 45 C82 35, 86 24, 94 22 C98 30, 95 40, 89 45Z" fill="#F9E8EE" stroke="#C99CA8" strokeWidth="1" />
      <path d="M91 22 C87 14, 91 6, 97 5 C100 12, 96 18, 91 22Z" fill="#FFFDF9" stroke="#C99CA8" strokeWidth="1" />

      {/* Connecting pedicels */}
      <path d="M87 166 L66 154" stroke="#7D8E78" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M88 130 L107 119" stroke="#7D8E78" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M82 92 L72 79" stroke="#7D8E78" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const PETALS = [
  { left: '6%', duration: '17s', delay: '-2s', drift: '28px', spin: '160deg', size: 14, color: '#F5D5E0' },
  { left: '15%', duration: '21s', delay: '-9s', drift: '-34px', spin: '-140deg', size: 11, color: '#FFFDF9' },
  { left: '26%', duration: '19s', delay: '-4s', drift: '22px', spin: '190deg', size: 13, color: '#EBDDF2' },
  { left: '38%', duration: '23s', delay: '-14s', drift: '-20px', spin: '130deg', size: 10, color: '#F5D5E0' },
  { left: '51%', duration: '18s', delay: '-7s', drift: '38px', spin: '-175deg', size: 13, color: '#FFFDF9' },
  { left: '64%', duration: '22s', delay: '-11s', drift: '-28px', spin: '150deg', size: 12, color: '#F3DCE5' },
  { left: '76%', duration: '16s', delay: '-3s', drift: '24px', spin: '-120deg', size: 11, color: '#EBDDF2' },
  { left: '88%', duration: '20s', delay: '-15s', drift: '-32px', spin: '200deg', size: 14, color: '#FFFDF9' },
  { left: '94%', duration: '18s', delay: '-6s', drift: '-18px', spin: '-160deg', size: 10, color: '#F5D5E0' },
];

const SPARKLES = [
  { top: '14%', left: '12%', delay: '0s', duration: '4.2s' },
  { top: '24%', left: '84%', delay: '1.3s', duration: '3.8s' },
  { top: '48%', left: '7%', delay: '2.1s', duration: '4.6s' },
  { top: '62%', left: '91%', delay: '0.7s', duration: '4.0s' },
  { top: '80%', left: '18%', delay: '1.8s', duration: '4.8s' },
  { top: '76%', left: '78%', delay: '2.6s', duration: '3.9s' },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <div
          key={idx}
          className="animate-petal absolute -top-10"
          style={
            {
              left: petal.left,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
              '--petal-drift': petal.drift,
              '--petal-spin': petal.spin,
            } as React.CSSProperties
          }
        >
          <svg width={petal.size} height={petal.size * 1.4} viewBox="0 0 16 22" fill="none">
            <path
              d="M8 1C12 5 15 11 12 17C10 20 6 20 4 17C1 11 4 5 8 1Z"
              fill={petal.color}
              stroke="#DFC2CC"
              strokeWidth="0.7"
            />
          </svg>
        </div>
      ))}

      {SPARKLES.map((sp, idx) => (
        <div
          key={`sp-${idx}`}
          className="animate-sparkle absolute"
          style={
            {
              top: sp.top,
              left: sp.left,
              '--sparkle-duration': sp.duration,
              '--sparkle-delay': sp.delay,
            } as React.CSSProperties
          }
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 0L9.4 6.6L16 8L9.4 9.4L8 16L6.6 9.4L0 8L6.6 6.6L8 0Z"
              fill="#D9A7B8"
              fillOpacity="0.45"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function VintageEnvelope({
  isOpen,
  onOpen,
  recipient = 'For Nivrity',
  sealText = 'N',
  buttonLabel = 'Open your little surprise',
}: {
  isOpen: boolean;
  onOpen: () => void;
  recipient?: string;
  sealText?: string;
  buttonLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[340px] sm:max-w-[380px] select-none"
      >
        {/* Envelope Shadow Base */}
        <div className="relative h-56 sm:h-64 w-full rounded-2xl bg-[#F4E6EA] border border-[#E2C9D2] shadow-[0_20px_50px_rgba(128,74,92,0.12)] overflow-hidden">
          {/* Inner letter peeking up */}
          <motion.div
            animate={isOpen ? { y: -38 } : { y: 8 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 top-5 bottom-4 rounded-xl bg-[#FFFDF9] border border-[#E8D7DD] flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="font-editorial italic text-xl sm:text-2xl text-[#382128]">
              {recipient}
            </p>
            <p className="mt-1 text-xs tracking-wide text-[#7E5D67]">
              Handle gently · made with effort
            </p>
          </motion.div>

          {/* Left & Right Envelope Folds */}
          <svg
            viewBox="0 0 380 240"
            className="absolute inset-0 h-full w-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <polygon points="0,0 190,132 0,240" fill="#F8ECEF" stroke="#E5CED6" strokeWidth="1" />
            <polygon points="380,0 190,132 380,240" fill="#F6E8EC" stroke="#E5CED6" strokeWidth="1" />
            <polygon points="0,240 190,115 380,240" fill="#FAF0F3" stroke="#E2C9D2" strokeWidth="1.2" />
          </svg>

          {/* Animated Top Flap */}
          <motion.div
            initial={false}
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            className="absolute inset-x-0 top-0 h-32 sm:h-36 pointer-events-none"
          >
            <svg viewBox="0 0 380 140" className="h-full w-full" preserveAspectRatio="none">
              <polygon points="0,0 190,128 380,0" fill="#F3E2E7" stroke="#DFC3CD" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Wax Seal */}
          <motion.button
            type="button"
            onClick={onOpen}
            aria-label={buttonLabel}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            animate={isOpen ? { opacity: 0, scale: 0.7 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-[#B35672] text-[#FFFDF9] border-2 border-[#D48A9F] shadow-[0_6px_18px_rgba(143,61,87,0.35)] flex items-center justify-center font-editorial italic text-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F3D57]"
          >
            {sealText}
          </motion.button>
        </div>
      </motion.div>

      {!isOpen && (
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mt-8 min-h-[48px] px-7 py-3 rounded-full bg-[#B35672] hover:bg-[#9D4560] text-[#FFFDF9] font-medium text-sm sm:text-base shadow-[0_10px_28px_rgba(179,86,114,0.28)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F3D57] focus-visible:ring-offset-2"
        >
          {buttonLabel}
        </motion.button>
      )}
    </div>
  );
}
