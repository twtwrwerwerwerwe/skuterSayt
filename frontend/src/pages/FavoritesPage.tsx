import { useEffect, useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavStore } from '../store';
import { productApi } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import { PageLoader } from '../components/ui/Loaders';
import type { Product } from '../types';

export default function FavoritesPage() {
  const { ids } = useFavStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ids.length) { setLoading(false); return; }
    productApi.getAll({ limit: '100' })
      .then(r => setProducts(r.data.products.filter((p: Product) => ids.includes(p.id))))
      .finally(() => setLoading(false));
  }, [ids]);

  if (loading) return <div className="pt-20"><PageLoader /></div>;

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="section-title mb-8 flex items-center gap-3">
          <Heart className="text-red-500 fill-red-500" size={28} /> Sevimlilar ({products.length})
        </motion.h1>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">💔</div>
            <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-3">Sevimlilar bo'sh</h2>
            <p className="text-slate-500 mb-6">Mahsulotlarga ♥ bosib sevimlilarga qo'shing</p>
            <Link to="/products" className="btn-primary">
              Katalogga o'tish <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
