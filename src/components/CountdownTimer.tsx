import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date('2026-02-21T00:00:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', labelGuj: 'દિવસો', value: timeLeft.days },
    { label: 'Hours', labelGuj: 'કલાક', value: timeLeft.hours },
    { label: 'Minutes', labelGuj: 'મિનિટ', value: timeLeft.minutes },
    { label: 'Seconds', labelGuj: 'સેકન્ડ', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-3 md:gap-5 flex-wrap">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <div
            className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center gold-border-glow"
            style={{
              background: 'linear-gradient(145deg, rgba(212,175,55,0.15), rgba(128,0,0,0.3))',
              border: '2px solid rgba(212,175,55,0.5)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <motion.span
              key={unit.value}
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-3xl font-bold"
              style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
            >
              {String(unit.value).padStart(2, '0')}
            </motion.span>
          </div>
          <span
            className="mt-2 text-xs md:text-sm tracking-wider uppercase"
            style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
          >
            {unit.label}
          </span>
          <span
            className="text-xs opacity-60"
            style={{ color: '#D4AF37', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
          >
            {unit.labelGuj}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
