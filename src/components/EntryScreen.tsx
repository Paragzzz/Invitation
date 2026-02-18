import { motion } from 'framer-motion';
import { MandanaPattern } from './MandanaPattern';

interface EntryScreenProps {
  onEnter: () => void;
}

export function EntryScreen({ onEnter }: EntryScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center no-select overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #800000 0%, #5c0000 50%, #3a0000 100%)',
      }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Mandana Patterns */}
      <MandanaPattern />

      {/* Animated golden particle sparkles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: 'radial-gradient(circle, #D4AF37, transparent)',
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Decorative rotating ring */}
      <motion.div
        className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full opacity-[0.06]"
        style={{
          border: '1px solid #D4AF37',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[340px] h-[340px] md:w-[450px] md:h-[450px] rounded-full opacity-[0.04]"
        style={{
          border: '1px dashed #D4AF37',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center px-6 max-w-md mx-auto">
        {/* Om / Diya Symbol */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="mb-6"
        >
          <div
            className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(128,0,0,0.3) 100%)',
              border: '2px solid rgba(212,175,55,0.5)',
              boxShadow: '0 0 40px rgba(212,175,55,0.2), inset 0 0 20px rgba(212,175,55,0.1)',
            }}
          >
            <span className="text-4xl md:text-5xl" style={{ color: '#D4AF37' }}>
              ॐ
            </span>
          </div>
        </motion.div>

        {/* Ganesh Invocation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl text-center mb-4 shimmer-text"
          style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
        >
          ।। શ્રી ગણેશાય નમઃ ।।
        </motion.h1>

        {/* Ornamental line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-16 md:w-24" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37)' }} />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37" opacity="0.7">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
          <div className="h-px w-16 md:w-24" style={{ background: 'linear-gradient(270deg, transparent, #D4AF37)' }} />
        </motion.div>

        {/* Invitation text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="text-center text-xs md:text-sm tracking-[0.25em] uppercase mb-6"
          style={{ color: 'rgba(212,175,55,0.6)', fontFamily: "'Playfair Display', serif" }}
        >
          You are cordially invited
        </motion.p>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mb-3"
        >
          <h2
            className="text-5xl md:text-6xl lg:text-7xl font-bold shimmer-text leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Pooja
          </h2>
          <span
            className="text-2xl md:text-3xl italic my-1 inline-block"
            style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
          >
            &amp;
          </span>
          <h2
            className="text-5xl md:text-6xl lg:text-7xl font-bold shimmer-text leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ramji
          </h2>
        </motion.div>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="text-center text-sm md:text-base tracking-widest mb-10"
          style={{ color: 'rgba(212,175,55,0.5)', fontFamily: "'Playfair Display', serif" }}
        >
          21 · 02 · 2026
        </motion.p>

        {/* Open Kankotri Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnter}
            className="relative px-10 py-4 rounded-full text-base md:text-lg font-semibold tracking-wider cursor-pointer overflow-hidden button-glow group"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #f0d97a 30%, #D4AF37 60%, #b8941f 100%)',
              color: '#4a0000',
              fontFamily: "'Playfair Display', serif",
              border: 'none',
            }}
          >
            {/* Shimmer sweep on hover */}
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                animation: 'shimmer 2s infinite',
              }}
            />
            <span className="relative z-10 flex items-center gap-3">
              <span>Open Kankotri</span>
              <span style={{ fontFamily: "'Noto Sans Gujarati', sans-serif", fontSize: '0.85em' }}>
                | કંકોત્રી ખોલો
              </span>
            </span>
          </motion.button>

          {/* Sound notice */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0.6] }}
            transition={{ delay: 3.0, duration: 1 }}
            className="mt-4 text-xs flex items-center gap-2"
            style={{ color: 'rgba(212,175,55,0.45)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            Tap to open with music
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
