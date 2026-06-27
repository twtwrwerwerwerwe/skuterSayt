import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { adminApi } from '../../services/api';
import { formatPrice, getImageUrl } from '../../utils';
import { PageLoader } from '../../components/ui/Loaders';
import type { AdminStats } from '../../types';

const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  ACCEPTED: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  REJECTED: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStats().then(r => setStats(r.data.stats)).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;
  if (!stats) return null;

  const cards = [
    { icon: <Package size={22} />, label: t('admin.totalProducts'), value: stats.totalProducts, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { icon: <ShoppingBag size={22} />, label: t('admin.totalOrders'), value: stats.totalOrders, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { icon: <Clock size={22} />, label: t('admin.pendingOrders'), value: stats.pendingOrders, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { icon: <TrendingUp size={22} />, label: t('admin.revenue'), value: `${formatPrice(stats.revenue)} so'm`, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
  ];

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="card p-5">
            <div className={`w-11 h-11 ${c.bg} rounded-xl flex items-center justify-center ${c.color} mb-3`}>{c.icon}</div>
            <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{c.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{c.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Low stock alert */}
      {stats.lowStock.length > 0 && (
        <div className="card p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-yellow-500" />
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-300">{t('admin.lowStock')}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {stats.lowStock.map(p => (
              <span key={p.id} className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-3 py-1 rounded-full font-medium">
                {p.name}: {p.quantity} ta
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('admin.recentOrders')}</h3>
          <div className="space-y-3">
            {stats.recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-dark-700 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{order.firstName} {order.lastName}</p>
                  <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString('uz-UZ')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-orange-500">{formatPrice(order.totalPrice)} so'm</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLOR[order.status]}`}>
                    {t(`admin.${order.status.toLowerCase()}`)}
                  </span>
                </div>
              </div>
            ))}
            {stats.recentOrders.length === 0 && <p className="text-sm text-slate-400 text-center py-4">Buyurtmalar yo'q</p>}
          </div>
        </div>

        {/* Top products */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('admin.topProducts')}</h3>
          <div className="space-y-3">
            {stats.topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-6 text-xs font-bold text-slate-400">#{i + 1}</span>
                <img src={getImageUrl(p.images[0])} alt={p.name} className="w-10 h-8 rounded-lg object-cover bg-slate-100" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.sold} ta sotildi</p>
                </div>
                <p className="text-sm font-semibold text-orange-500 shrink-0">{formatPrice(p.price)}</p>
              </div>
            ))}
            {stats.topProducts.length === 0 && <p className="text-sm text-slate-400 text-center py-4">Ma'lumot yo'q</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
