import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, CreditCard } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import HeroSection from '../components/home/HeroSection';
import ProductCard from '../components/product/ProductCard';
import { ProductSkeleton } from '../components/ui/Loaders';
import { productApi } from '../services/api';
import type { Product } from '../types';

const FEATURES = [
  { icon: <Shield size={24} />, title: "2 Yil Kafolat", desc: "Barcha mototsikl va skuterlarga" },
  { icon: <Truck size={24} />, title: "Bepul Yetkazib Berish", desc: "Toshkent bo'ylab" },
  { icon: <CreditCard size={24} />, title: "Muddatli To'lov", desc: "24 oygacha bo'lib to'lash" },
  { icon: <Zap size={24} />, title: "Tezkor Servis", desc: "24 soat ichida ta'mirlash" },
];

export default function HomePage() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getAll({ limit: '8', sort: 'popular' })
      .then((res) => setProducts(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Features */}
      <section className="py-16 bg-slate-50 dark:bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-slate-100 dark:border-dark-700 hover:shadow-md hover:border-orange-200 dark:hover:border-orange-900 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center justify-center text-orange-500 mb-3">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-orange-500 font-medium text-sm mb-1 uppercase tracking-wider"
              >
                🏍️ Katalog
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="section-title"
              >
                {t('products.title')}
              </motion.h2>
            </div>
            <Link to="/products" className="btn-ghost text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 hidden sm:flex">
              {t('products.viewAll')}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
              : products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
            }
          </div>

          <div className="flex justify-center mt-10">
            <Link to="/products" className="btn-primary px-10">
              {t('products.viewAll')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-orange-600 p-10 md:p-16 text-white"
          >
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
            <div className="relative z-10 max-w-xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Bugun Buyurtma Bering
              </h2>
              <p className="text-orange-100 text-lg mb-8">
                Muddatli to'lov va maxsus chegirmalar bilan eng sevimli mototsiklingizni oling.
              </p>
              <Link to="/products" className="inline-flex items-center gap-2 bg-white text-orange-500 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors">
                Mahsulotlarni Ko'rish
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
