import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronDown, ChevronUp, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { orderApi } from '../../services/api';
import { formatPrice, getImageUrl } from '../../utils';
import { PageLoader } from '../../components/ui/Loaders';
import type { Order } from '../../types';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  ACCEPTED: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  REJECTED: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
};

export default function AdminOrders() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchOrders = () => {
    setLoading(true);
    const params: Record<string, string> = { limit: '100' };
    if (filter) params.status = filter;
    orderApi.getAll(params).then(r => setOrders(r.data.orders)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await orderApi.updateStatus(id, status);
      toast.success(status === 'ACCEPTED' ? 'Buyurtma qabul qilindi!' : 'Buyurtma rad etildi');
      fetchOrders();
    } catch { toast.error(t('common.error')); }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('admin.orders')} ({orders.length})</h2>
        <div className="flex gap-2">
          {['', 'PENDING', 'ACCEPTED', 'REJECTED'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === s ? 'bg-orange-500 text-white' : 'bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-dark-600'
              }`}>
              {s === '' ? 'Barchasi' : t(`admin.${s.toLowerCase()}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {orders.map((order, i) => (
            <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="card overflow-hidden">
              <div className="p-4 flex items-center gap-4">
                {/* New badge */}
                {order.status === 'PENDING' && (
                  <span className="shrink-0 text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                    {t('admin.newOrder')}
                  </span>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-slate-900 dark:text-white">{order.firstName} {order.lastName}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_STYLES[order.status]}`}>
                      {t(`admin.${order.status.toLowerCase()}`)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>📞 {order.phone}</span>
                    <span>📍 {order.address}</span>
                    <span>🕐 {new Date(order.createdAt).toLocaleString('uz-UZ')}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-bold text-orange-500">{formatPrice(order.totalPrice)} so'm</p>
                  <p className="text-xs text-slate-400">{order.items?.length} ta mahsulot</p>
                </div>

                {order.status === 'PENDING' && (
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => updateStatus(order.id, 'ACCEPTED')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold rounded-lg transition-colors">
                      <Check size={14} /> {t('admin.accept')}
                    </button>
                    <button onClick={() => updateStatus(order.id, 'REJECTED')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg transition-colors">
                      <X size={14} /> {t('admin.reject')}
                    </button>
                  </div>
                )}

                <button onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors shrink-0">
                  {expanded === order.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
              </div>

              <AnimatePresence>
                {expanded === order.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-slate-100 dark:border-dark-700">
                    <div className="p-4 space-y-3">
                      {order.items?.map(item => (
                        <div key={item.id} className="flex items-center gap-3">
                          <img src={getImageUrl(item.product?.images?.[0])} alt={item.product?.name}
                            className="w-12 h-10 rounded-lg object-cover bg-slate-100 dark:bg-dark-700" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900 dark:text-white">{item.product?.name}</p>
                            <p className="text-xs text-slate-500">x{item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold text-orange-500">{formatPrice(item.price * item.quantity)} so'm</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {orders.length === 0 && (
          <div className="text-center py-20">
            <Package size={48} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">Buyurtmalar yo'q</p>
          </div>
        )}
      </div>
    </div>
  );
}
