import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Warehouse, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';
import { productApi } from '../../services/api';
import { getImageUrl, formatPrice } from '../../utils';
import { PageLoader } from '../../components/ui/Loaders';
import type { Product } from '../../types';

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    productApi.getAll({ limit: '100' }).then(r => setProducts(r.data.products)).finally(() => setLoading(false));
  }, []);

  const adjustQty = async (id: string, delta: number) => {
    setUpdating(id);
    try {
      const res = await productApi.updateInventory(id, delta);
      setProducts(ps => ps.map(p => p.id === id ? { ...p, quantity: res.data.product.quantity } : p));
      if (res.data.product.quantity === 0) toast('⚠️ Mahsulot tugadi!', { icon: '⚠️' });
    } catch { toast.error('Xatolik'); }
    finally { setUpdating(null); }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Warehouse className="text-orange-500" size={22} /> Inventar boshqaruvi
      </h2>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-dark-700 bg-slate-50 dark:bg-dark-800/50">
              {['Mahsulot', 'Narx', 'Holat', 'Miqdor', 'Amallar'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                className="border-b border-slate-100 dark:border-dark-700 hover:bg-slate-50 dark:hover:bg-dark-800/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={getImageUrl(p.images[0])} alt={p.name} className="w-12 h-10 rounded-lg object-cover bg-slate-100" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{p.name}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-orange-500">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    p.quantity === 0
                      ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                      : p.quantity <= 3
                      ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                  }`}>
                    {p.quantity === 0 ? '🔴 Tugagan' : p.quantity <= 3 ? '🟡 Kam qoldi' : '🟢 Mavjud'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-lg font-display font-bold text-slate-900 dark:text-white">{p.quantity}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => adjustQty(p.id, -1)}
                      disabled={p.quantity === 0 || updating === p.id}
                      className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>
                    <button
                      onClick={() => adjustQty(p.id, 1)}
                      disabled={updating === p.id}
                      className="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-500 flex items-center justify-center hover:bg-green-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
