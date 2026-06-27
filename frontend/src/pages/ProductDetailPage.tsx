import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Heart, Star, ChevronLeft, ChevronRight,
  Zap, Globe, Gauge, Circle, CreditCard, Banknote, Calendar,
  MessageSquare, Package, Send
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { productApi, reviewApi } from '../services/api';
import { useCartStore, useFavStore } from '../store';
import { formatPrice, getImageUrl } from '../utils';
import { PageLoader } from '../components/ui/Loaders';
import ProductCard from '../components/product/ProductCard';
import CountdownTimer from '../components/ui/CountdownTimer';
import type { Product } from '../types';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { addItem, items } = useCartStore();
  const { toggle, has } = useFavStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({ author: '', rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setImgIndex(0);
    productApi.getOne(id)
      .then((res) => {
        setProduct(res.data.product);
        setSimilar(res.data.similar);
      })
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="pt-20"><PageLoader /></div>;
  if (!product) return null;

  const inCart = items.some((i) => i.product.id === product.id);
  const isFav = has(product.id);
  const outOfStock = product.quantity === 0;
  const isPromo = product.isPromotion && product.promoPrice;
  const displayPrice = isPromo ? product.promoPrice! : product.price;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem(product, qty);
    toast.success(`${product.name} savatga qo'shildi!`);
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.author || !reviewForm.comment) return;
    setSubmittingReview(true);
    try {
      await reviewApi.create({ productId: product.id, ...reviewForm });
      toast.success('Sharh qo\'shildi!');
      setReviewForm({ author: '', rating: 5, comment: '' });
      // Refresh product
      const res = await productApi.getOne(id!);
      setProduct(res.data.product);
    } catch {
      toast.error('Xatolik yuz berdi');
    } finally {
      setSubmittingReview(false);
    }
  };

  const avgRating = product.reviews?.length
    ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <button onClick={() => navigate('/products')} className="hover:text-orange-500 transition-colors flex items-center gap-1">
            <ChevronLeft size={16} />
            {t('nav.products')}
          </button>
          <span>/</span>
          <span className="text-slate-900 dark:text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <div>
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-dark-800 cursor-zoom-in mb-4"
              onClick={() => setLightboxOpen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIndex}
                  src={getImageUrl(product.images[imgIndex])}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {/* Nav arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); setImgIndex((i) => (i - 1 + product.images.length) % product.images.length); }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-dark-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setImgIndex((i) => (i + 1) % product.images.length); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-dark-800/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isBestseller && (
                  <span className="badge bg-orange-500 text-white">🔥 {t('products.bestseller')}</span>
                )}
                {isPromo && (
                  <span className="badge bg-red-500 text-white">{t('products.promotion')}</span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    i === imgIndex ? 'border-orange-500 shadow-md shadow-orange-500/25' : 'border-slate-200 dark:border-dark-600 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            {product.reviews && product.reviews.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={16} className={s <= Math.round(avgRating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'} />
                  ))}
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {avgRating.toFixed(1)} ({product.reviews.length} sharh)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="mb-4">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-bold text-orange-500">
                  {formatPrice(displayPrice)}
                </span>
                <span className="text-xl text-slate-500">{t('common.currency')}</span>
                {isPromo && (
                  <span className="text-xl text-slate-400 line-through">{formatPrice(product.price)}</span>
                )}
              </div>
            </div>

            {/* Countdown */}
            {isPromo && product.promoExpiresAt && (
              <CountdownTimer expiresAt={product.promoExpiresAt} />
            )}

            {/* Promo bonus */}
            {product.promoBonus && (
              <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3 mb-4">
                <span className="text-green-600 text-sm font-medium">🎁 Bonus: {product.promoBonus}</span>
              </div>
            )}

            {/* Stock */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium mb-6 ${
              outOfStock
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                : product.quantity <= 3
                ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
                : 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
            }`}>
              <Package size={14} />
              {outOfStock ? t('products.outOfStock') : `${t('products.remaining')}: ${product.quantity}`}
            </div>

            {/* Quantity + Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-dark-800 rounded-xl p-1">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg bg-white dark:bg-dark-700 flex items-center justify-center font-bold hover:bg-orange-50 hover:text-orange-500 transition-colors">−</button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.quantity, q + 1))} className="w-9 h-9 rounded-lg bg-white dark:bg-dark-700 flex items-center justify-center font-bold hover:bg-orange-50 hover:text-orange-500 transition-colors">+</button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={outOfStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  outOfStock ? 'btn-secondary opacity-50 cursor-not-allowed' :
                  inCart ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-500 border-2 border-orange-300' :
                  'btn-primary'
                }`}
              >
                <ShoppingCart size={18} />
                {outOfStock ? t('products.outOfStock') : inCart ? t('products.inCart') : t('products.addToCart')}
              </motion.button>

              <button
                onClick={() => toggle(product.id)}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  isFav ? 'border-red-300 bg-red-50 text-red-500' : 'border-slate-200 dark:border-dark-600 text-slate-400 hover:border-red-300 hover:text-red-500'
                }`}
              >
                <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-4 mb-6 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><Star size={14} className="text-yellow-400" /> {product.sold} ta sotildi</span>
              <span className="flex items-center gap-1.5"><ShoppingCart size={14} /> {product.cartCount} ta savatchada</span>
            </div>

            {/* Specs */}
            <div className="bg-slate-50 dark:bg-dark-800 rounded-2xl p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('product.specs')}</h3>
              {[
                { icon: <Zap size={16} />, label: t('product.enginePower'), val: product.enginePower },
                { icon: <Globe size={16} />, label: t('product.country'), val: product.country },
                { icon: <Gauge size={16} />, label: t('product.maxSpeed'), val: product.maxSpeed },
                { icon: <Circle size={16} />, label: t('product.tireSize'), val: product.tireSize },
              ].map(({ icon, label, val }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="text-orange-500">{icon}</span> {label}
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-12">
          <h2 className="section-title mb-4">{t('product.description')}</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{product.description}</p>
        </div>

        {/* Payment methods */}
        <div className="mb-12">
          <h2 className="section-title mb-6">{t('product.payment')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {product.paymentMethods.includes('cash') && (
              <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                <Banknote className="text-green-500 shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{t('product.cash')}</p>
                  <p className="text-xs text-slate-500">To'liq to'lov</p>
                </div>
              </div>
            )}
            {product.paymentMethods.includes('card') && (
              <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <CreditCard className="text-blue-500 shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{t('product.card')}</p>
                  <p className="text-xs text-slate-500">Plastik karta</p>
                </div>
              </div>
            )}
            {product.paymentMethods.includes('installment') && product.installmentPlans.length > 0 && (
              <div className="flex items-start gap-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-4">
                <Calendar className="text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white mb-2">{t('product.installment')}</p>
                  {product.installmentPlans.map((plan) => (
                    <div key={plan.id} className="flex items-center justify-between text-sm gap-4 mb-1">
                      <span className="text-slate-500">{plan.months} {t('product.months')}</span>
                      <span className="font-semibold text-orange-500">{formatPrice(plan.monthly)} {t('common.currency')}/{t('product.months')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-12">
          <h2 className="section-title mb-6">{t('product.reviews')} ({product.reviews?.length || 0})</h2>

          {/* Review form */}
          <form onSubmit={handleReview} className="card p-6 mb-8">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('product.addReview')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Ismingiz"
                value={reviewForm.author}
                onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                className="input"
                required
              />
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="input"
              >
                {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r} ★</option>)}
              </select>
            </div>
            <textarea
              placeholder="Mahsulot haqida fikringiz..."
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              className="input mb-4 resize-none h-24"
              required
            />
            <button type="submit" disabled={submittingReview} className="btn-primary">
              <Send size={16} />
              {submittingReview ? t('common.loading') : 'Sharh yuborish'}
            </button>
          </form>

          {/* Reviews list */}
          <div className="space-y-4">
            {product.reviews?.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-5"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{review.author}</p>
                    <div className="flex mt-1">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} size={12} className={s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'} />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(review.createdAt).toLocaleDateString('uz-UZ')}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{review.comment}</p>
              </motion.div>
            ))}

            {(!product.reviews || product.reviews.length === 0) && (
              <div className="text-center py-10 text-slate-400">
                <MessageSquare size={40} className="mx-auto mb-3 opacity-40" />
                <p>Hozircha sharh yo'q. Birinchi bo'lib sharh qoldiring!</p>
              </div>
            )}
          </div>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div>
            <h2 className="section-title mb-6">{t('product.similar')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {similar.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.img
              src={getImageUrl(product.images[imgIndex])}
              alt={product.name}
              className="max-w-full max-h-full object-contain rounded-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
            <button className="absolute top-6 right-6 text-white text-3xl hover:text-orange-400" onClick={() => setLightboxOpen(false)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
