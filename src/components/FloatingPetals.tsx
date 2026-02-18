import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface Petal {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  opacity: number;
  color: string;
}

export function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  const createPetal = useCallback((id: number): Petal => {
    const colors = [
      'rgba(180, 30, 30, 0.7)',
      'rgba(200, 50, 50, 0.6)',
      'rgba(220, 80, 80, 0.5)',
      'rgba(212, 175, 55, 0.4)',
      'rgba(255, 100, 100, 0.5)',
      'rgba(160, 20, 20, 0.6)',
    ];
    return {
      id,
      x: Math.random() * 100,
      size: Math.random() * 14 + 8,
      delay: Math.random() * 8,
      duration: Math.random() * 8 + 10,
      rotation: Math.random() * 360,
      opacity: Math.random() * 0.5 + 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }, []);

  useEffect(() => {
    const initialPetals = Array.from({ length: 18 }, (_, i) => createPetal(i));
    setPetals(initialPetals);
  }, [createPetal]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.x}%`,
            top: '-5%',
            width: petal.size,
            height: petal.size,
          }}
          initial={{
            y: '-10vh',
            x: 0,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            y: '110vh',
            x: [0, 40, -30, 50, -20, 30],
            rotate: [0, 180, 360, 540, 720],
            opacity: [0, petal.opacity, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Rose petal shape */}
          <svg
            viewBox="0 0 24 24"
            width={petal.size}
            height={petal.size}
            style={{ filter: 'blur(0.5px)' }}
          >
            <path
              d="M12 2C8 2 4 6 4 10C4 14 8 18 12 22C16 18 20 14 20 10C20 6 16 2 12 2Z"
              fill={petal.color}
            />
            <path
              d="M12 4C10 4 7 7 7 10C7 13 10 16 12 19C14 16 17 13 17 10C17 7 14 4 12 4Z"
              fill={petal.color}
              opacity="0.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
