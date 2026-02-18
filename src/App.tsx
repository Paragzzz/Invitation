import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from './hooks/useAudio';
import { EntryScreen } from './components/EntryScreen';
import { CurtainReveal } from './components/CurtainReveal';
import { AudioToggle } from './components/AudioToggle';
import { FloatingPetals } from './components/FloatingPetals';
import { MandanaPattern } from './components/MandanaPattern';
import { CountdownTimer } from './components/CountdownTimer';
import { OrnamentalDivider } from './components/OrnamentalDivider';

export function App() {
  const [entered, setEntered] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const [saved, setSaved] = useState(false);
  const { startAudio, toggleMute, isMuted, isPlaying } = useAudio();

  const handleEnter = useCallback(() => {
    setEntered(true);
    startAudio();
  }, [startAudio]);

  const handleCurtainComplete = useCallback(() => {
    setCurtainDone(true);
  }, []);

  const handleSaveDate = () => {
    setSaved(true);
    const startDate = '20260221T100000';
    const endDate = '20260221T220000';
    const title = encodeURIComponent('Pooja & Ramji Wedding Ceremony');
    const details = encodeURIComponent(
      'You are cordially invited to the wedding ceremony of Pooja & Ramji. Invited with Joy by the Vakatar Family.'
    );
    const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}`;
    window.open(calUrl, '_blank');
  };

  const contentVisible = entered && curtainDone;

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #3a0000 0%, #800000 15%, #600000 40%, #800000 65%, #4a0000 85%, #3a0000 100%)',
      }}
    >
      {/* ========== ENTRY SCREEN ========== */}
      <AnimatePresence>
        {!entered && <EntryScreen key="entry" onEnter={handleEnter} />}
      </AnimatePresence>

      {/* ========== CURTAIN REVEAL ========== */}
      {entered && !curtainDone && (
        <CurtainReveal onComplete={handleCurtainComplete} />
      )}

      {/* ========== FLOATING ROSE PETALS ========== */}
      {contentVisible && <FloatingPetals />}

      {/* ========== AUDIO TOGGLE ========== */}
      {isPlaying && contentVisible && (
        <AudioToggle isMuted={isMuted} onToggle={toggleMute} />
      )}

      {/* ========== AMBIENT BACKGROUND EFFECTS ========== */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 25%, rgba(212,175,55,0.04) 0%, transparent 45%),
            radial-gradient(circle at 85% 75%, rgba(212,175,55,0.03) 0%, transparent 45%),
            radial-gradient(circle at 50% 50%, rgba(212,175,55,0.02) 0%, transparent 60%)
          `,
        }}
      />

      {/* ========== MAIN CONTENT ========== */}
      <div className="relative z-20">

        {/* ===== SECTION 1: GANESH INVOCATION + HOST LINE ===== */}
        <motion.section
          className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative"
          initial="hidden"
          animate={contentVisible ? 'visible' : 'hidden'}
          variants={sectionVariants}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <MandanaPattern />

          {/* Ganesh Symbol */}
          <motion.div
            initial={{ scale: 0, rotate: -120 }}
            animate={contentVisible ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="mb-5"
          >
            <div
              className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center breathe"
              style={{
                background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(128,0,0,0.4) 100%)',
                border: '2px solid rgba(212,175,55,0.5)',
                boxShadow: '0 0 50px rgba(212,175,55,0.15), inset 0 0 30px rgba(212,175,55,0.08)',
              }}
            >
              <span className="text-4xl md:text-5xl" style={{ color: '#D4AF37' }}>ॐ</span>
            </div>
          </motion.div>

          {/* Shri Ganeshay Namah */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contentVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-center mb-4"
          >
            <h1
              className="text-2xl md:text-4xl lg:text-5xl font-bold leading-relaxed shimmer-text"
              style={{ fontFamily: "'Noto Sans Gujarati', sans-serif" }}
            >
              ।। શ્રી ગણેશાય નમઃ ।।
            </h1>
          </motion.div>

          <OrnamentalDivider className="mb-5 w-full max-w-xs md:max-w-sm" />

          {/* Host Line */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={contentVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="text-center mb-3"
          >
            <p
              className="text-sm md:text-base tracking-[0.2em] uppercase"
              style={{ color: 'rgba(212,175,55,0.65)', fontFamily: "'Playfair Display', serif" }}
            >
              Invited with Joy by the
            </p>
            <p
              className="text-xl md:text-2xl font-semibold mt-1 shimmer-text"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Vakatar Family
            </p>
          </motion.div>

          <OrnamentalDivider className="mb-5 w-full max-w-xs md:max-w-sm" />

          {/* Subtitles */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={contentVisible ? { opacity: 1 } : {}}
            transition={{ delay: 1.3, duration: 0.7 }}
            className="text-center text-xs md:text-sm tracking-[0.3em] uppercase"
            style={{ color: 'rgba(212,175,55,0.55)', fontFamily: "'Playfair Display', serif" }}
          >
            Wedding Invitation
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={contentVisible ? { opacity: 1 } : {}}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="text-center text-base md:text-lg mt-1"
            style={{ color: 'rgba(212,175,55,0.5)', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
          >
            લગ્ન કંકોત્રી
          </motion.p>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={contentVisible ? { opacity: 1 } : {}}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span
                className="text-[10px] tracking-[0.3em] uppercase"
                style={{ color: 'rgba(212,175,55,0.4)' }}
              >
                Scroll Down
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="2">
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* ===== SECTION 2: HERO CARD — COUPLE NAMES ===== */}
        <motion.section
          className="min-h-screen flex items-center justify-center px-4 py-16 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={sectionVariants}
          transition={{ duration: 0.8 }}
        >
          <MandanaPattern />

          <div className="w-full max-w-md md:max-w-lg mx-auto">
            {/* Gold border wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="relative p-[3px] rounded-2xl gold-border-glow"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #f5e6a3, #D4AF37, #b8941f, #D4AF37)',
              }}
            >
              {/* Inner card */}
              <div
                className="rounded-2xl px-6 py-10 md:px-12 md:py-14 text-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(150deg, #800000 0%, #5c0000 40%, #700000 70%, #800000 100%)',
                }}
              >
                {/* Inner border */}
                <div
                  className="absolute inset-4 md:inset-5 rounded-xl pointer-events-none"
                  style={{ border: '1px solid rgba(212,175,55,0.25)' }}
                />

                {/* Corner flourishes */}
                {[
                  'top-5 left-5 border-t-2 border-l-2 rounded-tl-lg',
                  'top-5 right-5 border-t-2 border-r-2 rounded-tr-lg',
                  'bottom-5 left-5 border-b-2 border-l-2 rounded-bl-lg',
                  'bottom-5 right-5 border-b-2 border-r-2 rounded-br-lg',
                ].map((cls, i) => (
                  <div
                    key={i}
                    className={`absolute w-6 h-6 md:w-8 md:h-8 ${cls}`}
                    style={{ borderColor: 'rgba(212,175,55,0.4)' }}
                  />
                ))}

                {/* "Together with their families" */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-xs md:text-sm tracking-[0.35em] uppercase mb-2"
                  style={{ color: 'rgba(212,175,55,0.6)', fontFamily: "'Playfair Display', serif" }}
                >
                  Together with their families
                </motion.p>

                {/* Host family */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  className="text-xs tracking-[0.2em] uppercase mb-6"
                  style={{ color: 'rgba(212,175,55,0.4)', fontFamily: "'Playfair Display', serif" }}
                >
                  The Vakatar Family
                </motion.p>

                {/* Bride Name */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                >
                  <h2
                    className="text-5xl md:text-7xl font-bold mb-1 shimmer-text"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Pooja
                  </h2>
                  <p
                    className="text-sm md:text-base mb-3"
                    style={{ color: 'rgba(212,175,55,0.45)', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
                  >
                    પૂજા
                  </p>
                </motion.div>

                {/* Ampersand */}
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: -90 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5, type: 'spring', stiffness: 200 }}
                  className="my-3"
                >
                  <span
                    className="text-3xl md:text-4xl italic"
                    style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
                  >
                    &amp;
                  </span>
                </motion.div>

                {/* Groom Name */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                >
                  <h2
                    className="text-5xl md:text-7xl font-bold mb-1 shimmer-text"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Ramji
                  </h2>
                  <p
                    className="text-sm md:text-base mb-5"
                    style={{ color: 'rgba(212,175,55,0.45)', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
                  >
                    રામજી
                  </p>
                </motion.div>

                <OrnamentalDivider className="my-5" />

                {/* Date */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.0, duration: 0.6 }}
                >
                  <p
                    className="text-[10px] md:text-xs tracking-[0.35em] uppercase mb-3"
                    style={{ color: 'rgba(212,175,55,0.5)', fontFamily: "'Playfair Display', serif" }}
                  >
                    Request the pleasure of your company on
                  </p>
                  <div
                    className="inline-block px-5 py-3 md:px-8 md:py-4 rounded-lg"
                    style={{
                      background: 'rgba(212,175,55,0.08)',
                      border: '1px solid rgba(212,175,55,0.25)',
                    }}
                  >
                    <p
                      className="text-lg md:text-2xl font-semibold tracking-wide"
                      style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
                    >
                      Saturday, February 21<sup>st</sup>, 2026
                    </p>
                    <p
                      className="text-xs md:text-sm mt-1"
                      style={{
                        color: 'rgba(212,175,55,0.5)',
                        fontFamily: "'Noto Sans Gujarati', sans-serif",
                      }}
                    >
                      શનિવાર, ફેબ્રુઆરી ૨૧, ૨૦૨૬
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* ===== SECTION 3: TAHUKO (GUJARATI VERSE) ===== */}
        <motion.section
          className="py-16 md:py-24 px-4 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-xl md:max-w-2xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h3
                className="text-base md:text-lg tracking-[0.35em] uppercase mb-1"
                style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
              >
                Tahuko
              </h3>
              <p
                className="text-sm"
                style={{ color: 'rgba(212,175,55,0.45)', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
              >
                તાહુકો
              </p>
            </motion.div>

            <OrnamentalDivider className="mb-8" />

            {/* Verse Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              {/* Outer decorative frame */}
              <div
                className="absolute -inset-3 md:-inset-4 rounded-2xl pointer-events-none"
                style={{ border: '1px solid rgba(212,175,55,0.12)' }}
              />

              <div
                className="p-7 md:p-10 lg:p-12 rounded-xl text-center relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(212,175,55,0.06) 0%, rgba(128,0,0,0.3) 50%, rgba(212,175,55,0.04) 100%)',
                  border: '2px solid rgba(212,175,55,0.25)',
                  boxShadow: '0 0 60px rgba(212,175,55,0.06), inset 0 0 40px rgba(212,175,55,0.03)',
                }}
              >
                {/* Opening quote */}
                <div
                  className="absolute top-3 left-5 text-5xl md:text-7xl leading-none pointer-events-none"
                  style={{ color: 'rgba(212,175,55,0.12)', fontFamily: "'Playfair Display', serif" }}
                >
                  ❝
                </div>

                {/* Gujarati Verse Lines */}
                <div className="relative z-10 py-4">
                  {[
                    'સ્નેહના સાથિયા પુરાય,',
                    'હેતના હરખ વધામણા થાય,',
                    'મંગળ ઘડીએ માંડવે,',
                    'અવસર રૂડો ઉજવાય.',
                  ].map((line, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                      className="text-lg md:text-2xl lg:text-[1.7rem] leading-relaxed md:leading-loose my-1.5 md:my-2"
                      style={{
                        color: '#FFFDD0',
                        fontFamily: "'Noto Sans Gujarati', sans-serif",
                        textShadow: '0 0 25px rgba(212,175,55,0.15)',
                      }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                {/* Closing quote */}
                <div
                  className="absolute bottom-3 right-5 text-5xl md:text-7xl leading-none pointer-events-none"
                  style={{ color: 'rgba(212,175,55,0.12)', fontFamily: "'Playfair Display', serif" }}
                >
                  ❞
                </div>
              </div>
            </motion.div>

            {/* English Translation */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="text-center mt-7 text-xs md:text-sm italic leading-relaxed px-4"
              style={{ color: 'rgba(212,175,55,0.4)', fontFamily: "'Playfair Display', serif" }}
            >
              &ldquo;May the sathiyas of love be drawn, may the joy of affection overflow,
              <br className="hidden md:block" />
              in this auspicious moment under the mandap, may the occasion be beautifully celebrated.&rdquo;
            </motion.p>
          </div>
        </motion.section>

        {/* ===== SECTION 4: COUNTDOWN + SAVE THE DATE ===== */}
        <motion.section
          className="py-16 md:py-24 px-4 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          transition={{ duration: 0.8 }}
        >
          <MandanaPattern />

          <div className="max-w-lg mx-auto text-center">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h3
                className="text-base md:text-lg tracking-[0.35em] uppercase mb-1"
                style={{ color: '#D4AF37', fontFamily: "'Playfair Display', serif" }}
              >
                Save the Date
              </h3>
              <p
                className="text-sm"
                style={{ color: 'rgba(212,175,55,0.45)', fontFamily: "'Noto Sans Gujarati', sans-serif" }}
              >
                તારીખ યાદ રાખજો
              </p>
            </motion.div>

            <OrnamentalDivider className="mb-10" />

            {/* Countdown Timer */}
            <div className="mb-10">
              <CountdownTimer />
            </div>

            <OrnamentalDivider className="mb-10" />

            {/* Save the Date Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 45px rgba(212,175,55,0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSaveDate}
                className="relative px-8 py-3.5 md:px-10 md:py-4 rounded-full text-base md:text-lg font-semibold tracking-wider uppercase cursor-pointer overflow-hidden group"
                style={{
                  background: saved
                    ? 'linear-gradient(135deg, #2d7d46, #1a5c30)'
                    : 'linear-gradient(135deg, #D4AF37 0%, #f0d97a 30%, #D4AF37 60%, #b8941f 100%)',
                  color: saved ? '#FFFDD0' : '#4a0000',
                  fontFamily: "'Playfair Display', serif",
                  boxShadow: '0 0 30px rgba(212,175,55,0.3)',
                  border: 'none',
                }}
              >
                {/* Hover shimmer */}
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                  }}
                />
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  {saved ? (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      Date Saved!
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                        <path d="M12 14v4M10 16h4" />
                      </svg>
                      Save the Date
                    </>
                  )}
                </span>
              </motion.button>

              <p className="mt-3 text-[10px] md:text-xs" style={{ color: 'rgba(212,175,55,0.35)' }}>
                Opens Google Calendar
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* ===== SECTION 5: FOOTER / BLESSINGS ===== */}
        <motion.footer
          className="py-14 md:py-20 px-4 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={sectionVariants}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-md mx-auto text-center">
            <OrnamentalDivider className="mb-8" />

            {/* Blessing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <p
                className="text-lg md:text-xl mb-2.5"
                style={{
                  color: '#FFFDD0',
                  fontFamily: "'Noto Sans Gujarati', sans-serif",
                  textShadow: '0 0 20px rgba(212,175,55,0.15)',
                }}
              >
                આપના આશીર્વાદ અને શુભેચ્છાની અપેક્ષા સહ...
              </p>
              <p
                className="text-xs md:text-sm italic"
                style={{ color: 'rgba(212,175,55,0.45)', fontFamily: "'Playfair Display', serif" }}
              >
                We humbly seek your blessings and best wishes...
              </p>
            </motion.div>

            {/* Family attribution */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-8"
            >
              <p
                className="text-xs tracking-[0.2em] uppercase mb-3"
                style={{ color: 'rgba(212,175,55,0.4)', fontFamily: "'Playfair Display', serif" }}
              >
                With love from the Vakatar Family
              </p>
            </motion.div>

            {/* Couple names footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-4"
            >
              <p
                className="text-3xl md:text-4xl font-bold shimmer-text"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pooja &amp; Ramji
              </p>
              <p
                className="text-sm mt-3 tracking-[0.4em]"
                style={{ color: 'rgba(212,175,55,0.4)', fontFamily: "'Playfair Display', serif" }}
              >
                21 · 02 · 2026
              </p>
            </motion.div>

            {/* Decorative emojis */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-6 flex justify-center gap-5"
            >
              {['🪔', '❤️', '🪔'].map((emoji, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.5, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-lg"
                  style={{ filter: 'brightness(0.85)' }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>

            <OrnamentalDivider className="mt-8 mb-5" />

            {/* Made with love */}
            <p className="text-[10px]" style={{ color: 'rgba(212,175,55,0.2)' }}>
              Made with love for a special day
            </p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
