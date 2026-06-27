import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Zap, Shield, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SLIDES = [
  {
    bg: 'from-slate-900 via-slate-800 to-orange-950',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&auto=format&fit=crop',
    badge: '🏆 Yil Mototsikli 2024',
    title: 'Honda CB500F',
    subtitle: 'Shahar yo\'llarining shohsuluvoni',
    price: '45 000 000',
    accent: '#f97316',
  },
  {
    bg: 'from-slate-900 via-blue-950 to-slate-900',
    image: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=1200&auto=format&fit=crop',
    badge: '⚡ Eng Ko\'p Sotilgan',
    title: 'Yamaha NMAX 155',
    subtitle: 'Zamonaviy shahar skuteri',
    price: '28 000 000',
    accent: '#3b82f6',
  },
  {
    bg: 'from-slate-900 via-green-950 to-slate-900',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1200&auto=format&fit=crop',
    badge: '🔥 Yangi Keldi',
    title: 'Kawasaki Z650',
    subtitle: 'Kuch va dinamika birligi',
    price: '62 000 000',
    accent: '#22c55e',
  },
];

const STATS = [
  { icon: <Zap size={20} />, label: '500+', sub: "Mijozlar" },
  { icon: <Shield size={20} />, label: '2 yil', sub: "Kafolat" },
  { icon: <Star size={20} />, label: '4.9★', sub: "Reyting" },
];

export default function HeroSection() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => go((current - 1 + SLIDES.length) % SLIDES.length);
  const next = () => go((current + 1) % SLIDES.length);

  const slide = SLIDES[current];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className={`absolute inset-0 bg-gradient-to-r ${slide.bg}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      {/* Background image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`img-${current}`}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1, x: direction * 60 }}
          animate={{ opacity: 0.35, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {/* Badge */}
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-white"
                style={{ background: `${slide.accent}25`, border: `1px solid ${slide.accent}50` }}
              >
                {slide.badge}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-2"
              >
                {slide.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-slate-300 mb-3"
              >
                {slide.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex items-baseline gap-2 mb-8"
              >
                <span className="text-3xl font-display font-bold text-orange-400">{slide.price}</span>
                <span className="text-slate-400 text-lg">so'm</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/products" className="btn-primary text-base px-8 py-4">
                  {t('hero.cta')}
                  <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white border border-white/20 hover:bg-white/10 transition-all duration-200 backdrop-blur-sm">
                  {t('hero.contact')}
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-6 mt-16"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-5 py-3">
              <span className="text-orange-400">{stat.icon}</span>
              <div>
                <p className="text-white font-bold text-lg leading-none">{stat.label}</p>
                <p className="text-slate-400 text-xs mt-0.5">{stat.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4">
        <button onClick={prev} className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
          <ChevronLeft size={18} />
        </button>

        <div className="flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current ? 'w-8 h-2 bg-orange-500' : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button onClick={next} className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 right-8 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/60 rounded-full" />
        </div>
        <span className="text-white/40 text-xs" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>
  );
}
