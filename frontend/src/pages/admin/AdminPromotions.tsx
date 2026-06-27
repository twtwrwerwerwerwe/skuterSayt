import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { productApi } from '../../services/api';
import { formatPrice, getImageUrl } from '../../utils';
import { PageLoader } from '../../components/ui/Loaders';
import type { Product } from '../../types';

export default function AdminPromotions() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState({ newPrice: '', bonusItem: '', bonusImage: '', expiresAt: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    productApi.getAll({ limit: '100' }).then(r => setProducts(r.data.products)).finally(() => setLoading(false));
  }, []);

  const promoProducts = products.filter(p => p.isPromotion);
  const nonPromoProducts = products.filter(p => !p.isPromotion);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !form.newPrice || !form.expiresAt) { toast.error('Barcha maydonlarni to\'ldiring'); return; }
    setSaving(true);
    try {
      await productApi.createPromotion(selectedId, form);
      toast.success('Aksiya yaratildi!');
      setForm({ newPrice: '', bonusItem: '', bonusImage: '', expiresAt: '' });
      setSelectedId('');
      const res = await productApi.getAll({ limit: '100' });
      setProducts(res.data.products);
    } catch { toast.error(t('common.error')); }
    finally { setSaving(false); }
  };

  const handleRemove = async (id: string) => {
    try {
      await productApi.removePromotion(id);
      toast.success('Aksiya o\'chirildi');
      const res = await productApi.getAll({ limit: '100' });
      setProducts(res.data.products);
    } catch { toast.error(t('common.error')); }
  };

  if (loading) return <PageLoader />;

  const inputCls = "w-full px-3 py-2.5 bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-dark-600 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Create form */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
          <Tag className="text-orange-500" size={20} /> {t('admin.createPromo')}
        </h2>
        <form onSubmit={handleCreate} className="card p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Mahsulot *</label>
            <select className={inputCls} value={selectedId} onChange={e => setSelectedId(e.target.value)} required>
              <option value="">— Mahsulot tanlang —</option>
              {nonPromoProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.promoPrice')} (so'm) *</label>
            <input type="number" className={inputCls} placeholder="Yangi narx" value={form.newPrice} onChange={e => setForm(f => ({ ...f, newPrice: e.target.value }))} required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.bonusItem')}</label>
            <input type="text" className={inputCls} placeholder="Masalan: Helmet bepul" value={form.bonusItem} onChange={e => setForm(f => ({ ...f, bonusItem: e.target.value }))} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.expiresAt')} *</label>
            <input type="datetime-local" className={inputCls} value={form.expiresAt} onChange={e => setForm(f => ({ ...f, expiresAt: e.target.value }))} required />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full">
            <Plus size={16} /> {saving ? t('common.loading') : t('admin.createPromo')}
          </button>
        </form>
      </div>

      {/* Active promos */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Faol aksiyalar ({promoProducts.length})</h2>
        <div className="space-y-3">
          {promoProducts.map(p => (
            <motion.div key={p.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="card p-4 flex items-center gap-4">
              <img src={getImageUrl(p.images[0])} alt={p.name} className="w-14 h-12 rounded-xl object-cover bg-slate-100 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 dark:text-white text-sm truncate">{p.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-400 line-through">{formatPrice(p.price)}</span>
                  <span className="text-xs font-bold text-red-500">{formatPrice(p.promoPrice!)}</span>
                </div>
                {p.promoExpiresAt && (
                  <p className="text-xs text-slate-400 mt-0.5">
                    Tugaydi: {new Date(p.promoExpiresAt).toLocaleString('uz-UZ')}
                  </p>
                )}
              </div>
              <button onClick={() => handleRemove(p.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
          {promoProducts.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <Tag size={36} className="mx-auto mb-3 opacity-40" />
              <p>Hozircha faol aksiyalar yo'q</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
