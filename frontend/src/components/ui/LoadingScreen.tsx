import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Background grid */}
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />

          {/* Glowing orb */}
          <motion.div
            className="absolute w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Motorcycle SVG */}
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 mb-8"
          >
            <svg width="120" height="70" viewBox="0 0 120 70" fill="none">
              {/* Wheels */}
              <motion.circle cx="20" cy="55" r="13" stroke="#f97316" strokeWidth="3" fill="none"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '20px', originY: '55px' }}
              />
              <motion.circle cx="100" cy="55" r="13" stroke="#f97316" strokeWidth="3" fill="none"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '100px', originY: '55px' }}
              />
              {/* Wheel spokes */}
              <line x1="20" y1="42" x2="20" y2="68" stroke="#f97316" strokeWidth="1.5" opacity="0.6"/>
              <line x1="7" y1="55" x2="33" y2="55" stroke="#f97316" strokeWidth="1.5" opacity="0.6"/>
              <line x1="100" y1="42" x2="100" y2="68" stroke="#f97316" strokeWidth="1.5" opacity="0.6"/>
              <line x1="87" y1="55" x2="113" y2="55" stroke="#f97316" strokeWidth="1.5" opacity="0.6"/>
              {/* Body */}
              <path d="M20 42 L35 25 L70 20 L95 30 L100 42" stroke="#f97316" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
              {/* Tank */}
              <path d="M45 20 L80 18 L85 28 L40 30 Z" fill="#f97316" fillOpacity="0.3" stroke="#f97316" strokeWidth="1.5"/>
              {/* Seat */}
              <path d="M60 20 L90 18 L92 23 L60 25 Z" fill="#f97316" fillOpacity="0.5"/>
              {/* Handlebar */}
              <path d="M88 18 L95 10 L100 12" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>
              {/* Front fork */}
              <path d="M92 28 L98 42" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
              {/* Exhaust */}
              <path d="M25 38 L15 42 L10 40" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"/>
              {/* Speed lines */}
              <motion.g
                animate={{ x: [-5, -20], opacity: [0.8, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.2 }}
              >
                <line x1="0" y1="38" x2="12" y2="38" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="2" y1="43" x2="10" y2="43" stroke="#f97316" strokeWidth="1" strokeLinecap="round"/>
                <line x1="4" y1="33" x2="8" y2="33" stroke="#f97316" strokeWidth="1" strokeLinecap="round"/>
              </motion.g>
            </svg>
          </motion.div>

          {/* Logo text */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative z-10 text-center"
          >
            <h1 className="font-display text-5xl font-bold tracking-wider mb-1">
              <span className="text-white">MOTO</span>
              <span className="text-orange-500">UZ</span>
            </h1>
            <p className="text-slate-400 text-sm tracking-widest uppercase">Premium Mototsikl Do'koni</p>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            className="relative z-10 mt-10 w-48 h-1 bg-slate-700 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
