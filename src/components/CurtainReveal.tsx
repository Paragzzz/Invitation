import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CurtainRevealProps {
  onComplete: () => void;
}

export function CurtainReveal({ onComplete }: CurtainRevealProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Wait a moment for entry screen to fade, then open curtains
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 1400);
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const curtainFolds = [...Array(6)];

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[60] flex overflow-hidden">
          {/* Left Curtain */}
          <motion.div
            className="w-1/2 h-full relative"
            initial={{ x: 0 }}
            exit={{ x: '-105%' }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Fabric base */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(160deg, #6a0000 0%, #800000 30%, #9a1818 50%, #800000 70%, #5c0000 100%)',
              }}
            />
            {/* Fabric folds (vertical highlights) */}
            <div className="absolute inset-0">
              {curtainFolds.map((_, i) => (
                <div
                  key={i}
                  className="absolute top-0 bottom-0"
                  style={{
                    left: `${i * 16.66}%`,
                    width: '16.66%',
                    background: `linear-gradient(90deg,
                      transparent 0%,
                      rgba(255,255,255,0.03) 20%,
                      rgba(212,175,55,0.06) 40%,
                      rgba(0,0,0,0.08) 60%,
                      rgba(255,255,255,0.02) 80%,
                      transparent 100%
                    )`,
                  }}
                />
              ))}
            </div>
            {/* Gold trim on edge */}
            <div
              className="absolute top-0 right-0 bottom-0 w-[3px]"
              style={{
                background: 'linear-gradient(180deg, #f5e6a3, #D4AF37, #b8941f, #D4AF37, #f5e6a3)',
              }}
            />
            {/* Decorative gold tassel */}
            <div className="absolute top-0 right-2 flex flex-col items-center">
              <div className="w-3 h-6" style={{ background: 'linear-gradient(180deg, #D4AF37, #b8941f)' }} />
              <div
                className="w-6 h-10 rounded-b-full"
                style={{
                  background: 'linear-gradient(180deg, #D4AF37, #e8cc6e, #b8941f)',
                  boxShadow: '0 2px 8px rgba(212,175,55,0.3)',
                }}
              />
              <div className="w-[2px] h-8" style={{ background: '#D4AF37' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#D4AF37' }} />
            </div>
            {/* Gold embroidery pattern */}
            <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
              <svg viewBox="0 0 200 60" fill="none" className="w-full h-full">
                <path d="M0 30 Q25 10 50 30 T100 30 T150 30 T200 30" stroke="#D4AF37" strokeWidth="1" fill="none" />
                <path d="M0 40 Q25 20 50 40 T100 40 T150 40 T200 40" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
                <path d="M0 50 Q25 30 50 50 T100 50 T150 50 T200 50" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
              </svg>
            </div>
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            className="w-1/2 h-full relative"
            initial={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Fabric base */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(200deg, #6a0000 0%, #800000 30%, #9a1818 50%, #800000 70%, #5c0000 100%)',
              }}
            />
            {/* Fabric folds */}
            <div className="absolute inset-0">
              {curtainFolds.map((_, i) => (
                <div
                  key={i}
                  className="absolute top-0 bottom-0"
                  style={{
                    left: `${i * 16.66}%`,
                    width: '16.66%',
                    background: `linear-gradient(90deg,
                      transparent 0%,
                      rgba(255,255,255,0.02) 20%,
                      rgba(212,175,55,0.05) 40%,
                      rgba(0,0,0,0.07) 60%,
                      rgba(255,255,255,0.03) 80%,
                      transparent 100%
                    )`,
                  }}
                />
              ))}
            </div>
            {/* Gold trim */}
            <div
              className="absolute top-0 left-0 bottom-0 w-[3px]"
              style={{
                background: 'linear-gradient(180deg, #f5e6a3, #D4AF37, #b8941f, #D4AF37, #f5e6a3)',
              }}
            />
            {/* Tassel */}
            <div className="absolute top-0 left-2 flex flex-col items-center">
              <div className="w-3 h-6" style={{ background: 'linear-gradient(180deg, #D4AF37, #b8941f)' }} />
              <div
                className="w-6 h-10 rounded-b-full"
                style={{
                  background: 'linear-gradient(180deg, #D4AF37, #e8cc6e, #b8941f)',
                  boxShadow: '0 2px 8px rgba(212,175,55,0.3)',
                }}
              />
              <div className="w-[2px] h-8" style={{ background: '#D4AF37' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#D4AF37' }} />
            </div>
            {/* Gold embroidery */}
            <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
              <svg viewBox="0 0 200 60" fill="none" className="w-full h-full">
                <path d="M0 30 Q25 10 50 30 T100 30 T150 30 T200 30" stroke="#D4AF37" strokeWidth="1" fill="none" />
                <path d="M0 40 Q25 20 50 40 T100 40 T150 40 T200 40" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
                <path d="M0 50 Q25 30 50 50 T100 50 T150 50 T200 50" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
              </svg>
            </div>
          </motion.div>

          {/* Center content visible between curtains */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-xl md:text-3xl shimmer-text"
                style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
              >
                ।। શ્રી ગણેશાય નમઃ ।।
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-sm md:text-base mt-3 tracking-[0.3em] uppercase"
                style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
              >
                Welcome
              </motion.p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
