import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, CheckCircle, X, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { useCartStore } from '../store';
import { formatPrice, getImageUrl } from '../utils';
import { orderApi } from '../services/api';
import { InlineLoader } from '../components/ui/Loaders';

interface CheckoutForm {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
}

export default function CartPage() {
  const { t } = useTranslation();
  const { items, removeItem, updateQty, toggleSelect, selectAll, clearSelected, selectedItems, totalPrice } = useCartStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CheckoutForm>({ firstName: '', lastName: '', phone: '', address: '' });

  const selected = selectedItems();
  const total = totalPrice();
  const allSelected = items.length > 0 && items.every((i) => i.selected);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.phone || !form.address) {
      toast.error(t('checkout.required'));
      return;
    }

    setSubmitting(true);
    try {
      await orderApi.create({
        ...form,
        items: selected.map((i) => ({ productId: i.product.id, quantity: i.quantity }))
      });
      setSuccess(true);
      clearSelected();
    } catch {
      toast.error(t('common.error'));
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-8xl mb-6"
          >
            🛒
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{t('cart.empty')}</h2>
          <p className="text-slate-500 mb-8">{t('cart.emptyDesc')}</p>
          <Link to="/products" className="btn-primary">
            {t('cart.continue')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="section-title mb-8 flex items-center gap-3">
          <ShoppingCart className="text-orange-500" />
          {t('cart.title')}
          <span className="text-lg font-normal text-slate-500">({items.length})</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Select all */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-dark-700">
              <button
                onClick={() => selectAll(!allSelected)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  allSelected ? 'bg-orange-500 border-orange-500' : 'border-slate-300 dark:border-dark-600 hover:border-orange-400'
                }`}
              >
                {allSelected && <CheckCircle size={14} className="text-white" />}
              </button>
              <span className="text-sm text-slate-600 dark:text-slate-400">{t('cart.selectAll')}</span>
              <span className="ml-auto text-sm text-slate-500">{selected.length} {t('cart.selected')}</span>
            </div>

            <AnimatePresence>
              {items.map((item) => {
                const price = item.product.isPromotion && item.product.promoPrice
                  ? item.product.promoPrice
                  : item.product.price;

                return (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40, height: 0 }}
                    className="card p-4 flex items-center gap-4"
                  >
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleSelect(item.product.id)}
                      className={`w-5 h-5 shrink-0 rounded border-2 flex items-center justify-center transition-all ${
                        item.selected ? 'bg-orange-500 border-orange-500' : 'border-slate-300 dark:border-dark-600 hover:border-orange-400'
                      }`}
                    >
                      {item.selected && <CheckCircle size={14} className="text-white" />}
                    </button>

                    {/* Image */}
                    <Link to={`/products/${item.product.slug || item.product.id}`}>
                      <img
                        src={getImageUrl(item.product.images[0])}
                        alt={item.product.name}
                        className="w-20 h-16 object-cover rounded-xl bg-slate-100 dark:bg-dark-700 shrink-0"
                      />
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link to={`/products/${item.product.slug || item.product.id}`}>
                        <p className="font-semibold text-slate-900 dark:text-white text-sm leading-tight mb-1 line-clamp-2 hover:text-orange-500 transition-colors">
                          {item.product.name}
                        </p>
                      </Link>
                      <p className="text-orange-500 font-bold">
                        {formatPrice(price)} <span className="text-xs text-slate-400 font-normal">{t('common.currency')}</span>
                      </p>
                    </div>

                    {/* Qty */}
                    <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-dark-800 rounded-xl p-1">
                      <button
                        onClick={() => item.quantity <= 1 ? removeItem(item.product.id) : updateQty(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-dark-700 flex items-center justify-center hover:text-orange-500 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-dark-700 flex items-center justify-center hover:text-orange-500 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right shrink-0 hidden sm:block">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{formatPrice(price * item.quantity)}</p>
                      <p className="text-xs text-slate-400">{t('common.currency')}</p>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-5">Buyurtma xulosasi</h3>

              <div className="space-y-3 mb-5 text-sm">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Tanlangan:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{selected.length} ta</span>
                </div>
                <div className="border-t border-slate-200 dark:border-dark-700 pt-3 flex justify-between font-bold text-lg">
                  <span>{t('cart.total')}:</span>
                  <span className="text-orange-500">{formatPrice(total)} <span className="text-sm font-normal text-slate-500">{t('common.currency')}</span></span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutOpen(true)}
                disabled={selected.length === 0}
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('cart.checkout')}
                <ArrowRight size={18} />
              </button>

              <Link to="/products" className="btn-ghost w-full mt-3 justify-center text-sm">
                {t('cart.continue')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget && !submitting) setCheckoutOpen(false); }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-dark-800 rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={40} className="text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('checkout.success')}</h3>
                    <p className="text-slate-500 mb-8">{t('checkout.successDesc')}</p>
                    <button
                      onClick={() => { setCheckoutOpen(false); setSuccess(false); }}
                      className="btn-primary w-full"
                    >
                      {t('common.close')}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleCheckout}>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('checkout.title')}</h3>
                      <button type="button" onClick={() => setCheckoutOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <X size={22} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('checkout.firstName')} *</label>
                          <input type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input" required />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('checkout.lastName')} *</label>
                          <input type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input" required />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('checkout.phone')} *</label>
                        <input type="tel" placeholder="+998 xx xxx xx xx" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" required />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('checkout.address')} *</label>
                        <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input resize-none h-20" required />
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-dark-700 flex justify-between items-center mb-5">
                      <span className="text-sm text-slate-500">{selected.length} ta mahsulot</span>
                      <span className="font-bold text-orange-500 text-lg">{formatPrice(total)} {t('common.currency')}</span>
                    </div>

                    <button type="submit" disabled={submitting} className="btn-primary w-full">
                      {submitting ? <InlineLoader size={18} /> : <Send size={18} />}
                      {submitting ? t('common.loading') : t('checkout.submit')}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
