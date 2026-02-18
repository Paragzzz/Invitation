import { motion } from 'framer-motion';

interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = '' }: OrnamentalDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <div className="h-px flex-1 max-w-24 md:max-w-32" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37)' }} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="#D4AF37"
          opacity="0.8"
        />
      </svg>
      <div className="w-2 h-2 rounded-full" style={{ background: '#D4AF37', opacity: 0.6 }} />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C12 2 14 8 18 12C14 16 12 22 12 22C12 22 10 16 6 12C10 8 12 2 12 2Z"
          fill="#D4AF37"
          opacity="0.6"
        />
      </svg>
      <div className="w-2 h-2 rounded-full" style={{ background: '#D4AF37', opacity: 0.6 }} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="#D4AF37"
          opacity="0.8"
        />
      </svg>
      <div className="h-px flex-1 max-w-24 md:max-w-32" style={{ background: 'linear-gradient(270deg, transparent, #D4AF37)' }} />
    </motion.div>
  );
}
