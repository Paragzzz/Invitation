import { motion } from 'framer-motion';

interface AudioToggleProps {
  isMuted: boolean;
  onToggle: () => void;
}

export function AudioToggle({ isMuted, onToggle }: AudioToggleProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.4, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-[80] w-12 h-12 rounded-full flex items-center justify-center cursor-pointer backdrop-blur-sm"
      style={{
        background: isMuted
          ? 'rgba(128,0,0,0.7)'
          : 'rgba(212,175,55,0.2)',
        border: `1.5px solid ${isMuted ? 'rgba(212,175,55,0.3)' : 'rgba(212,175,55,0.6)'}`,
        boxShadow: isMuted
          ? '0 2px 12px rgba(0,0,0,0.3)'
          : '0 2px 20px rgba(212,175,55,0.25)',
      }}
      title={isMuted ? 'Unmute' : 'Mute'}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
    >
      {isMuted ? (
        // Muted icon
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        // Playing icon with animation
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <motion.path
            d="M15.54 8.46a5 5 0 0 1 0 7.07"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.path
            d="M19.07 4.93a10 10 0 0 1 0 14.14"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.svg>
      )}
    </motion.button>
  );
}
