import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { productApi } from '../../services/api';
import { formatPrice, getImageUrl } from '../../utils';
import { PageLoader } from '../../components/ui/Loaders';
import type { Product } from '../../types';

export default function AdminProducts() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    setLoading(true);
    productApi.getAll({ limit: '100' }).then(r => setProducts(r.data.products)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`"${name}" ni o'chirish?`)) return;
    try {
      await productApi.delete(id);
      toast.success("Mahsulot o'chirildi");
      fetchProducts();
    } catch { toast.error(t('common.error')); }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('admin.products')} ({products.length})</h2>
        <Link to="/admin/products/new" className="btn-primary">
          <Plus size={16} /> {t('admin.addProduct')}
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-dark-700 bg-slate-50 dark:bg-dark-800/50">
                {['Mahsulot', 'Narx', 'Qoldi', 'Sotildi', 'Status', 'Amallar'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="border-b border-slate-100 dark:border-dark-700 hover:bg-slate-50 dark:hover:bg-dark-800/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={getImageUrl(p.images[0])} alt={p.name} className="w-12 h-10 rounded-lg object-cover bg-slate-100" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.country}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-orange-500">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${p.quantity === 0 ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : p.quantity <= 3 ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'}`}>
                      {p.quantity === 0 ? 'Tugagan' : p.quantity}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{p.sold}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {p.isBestseller && <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full">🔥 Bestseller</span>}
                      {p.isPromotion && <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full">Aksiya</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/products/${p.id}/edit`} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                        <Edit size={15} />
                      </Link>
                      <button onClick={() => handleDelete(p.id, p.name)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="text-center py-16">
              <Package size={40} className="mx-auto text-slate-300 mb-3" />
              <p className="text-slate-500">Mahsulotlar yo'q</p>
              <Link to="/admin/products/new" className="btn-primary mt-4 inline-flex">{t('admin.addProduct')}</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
