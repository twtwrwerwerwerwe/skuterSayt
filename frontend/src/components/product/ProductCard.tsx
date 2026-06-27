import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Zap, Star, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore, useFavStore } from '../../store';
import { formatPrice, getImageUrl } from '../../utils';
import type { Product } from '../../types';
import CountdownTimer from '../ui/CountdownTimer';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { t } = useTranslation();
  const { addItem, items } = useCartStore();
  const { toggle, has } = useFavStore();

  const inCart = items.some((i) => i.product.id === product.id);
  const isFav = has(product.id);
  const outOfStock = product.quantity === 0;
  const isPromo = product.isPromotion && product.promoPrice;
  const displayPrice = isPromo ? product.promoPrice! : product.price;
  const cheapestPlan = product.installmentPlans?.[0];

  const is24h = product.promoExpiresAt
    ? new Date(product.promoExpiresAt).getTime() - Date.now() < 86400000
    : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6, rotateX: 2 }}
      className="group relative card overflow-hidden cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Image container */}
      <Link to={`/products/${product.slug || product.id}`} className="block relative overflow-hidden aspect-[4/3]">
        <motion.img
          src={getImageUrl(product.images[0])}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isBestseller && (
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-1 badge bg-orange-500 text-white text-[11px]"
            >
              <TrendingUp size={10} />
              {t('products.bestseller')}
            </motion.span>
          )}
          {isPromo && (
            <span className="badge bg-red-500 text-white text-[11px] animate-pulse">
              🔥 {t('products.promotion')}
            </span>
          )}
          {outOfStock && (
            <span className="badge bg-slate-700 text-white text-[11px]">
              {t('products.outOfStock')}
            </span>
          )}
        </div>

        {/* Remaining stock warning */}
        {!outOfStock && product.quantity <= 3 && (
          <div className="absolute top-3 right-14 badge bg-yellow-500/90 text-white text-[11px]">
            {t('products.remaining')}: {product.quantity}
          </div>
        )}

        {/* Favorite button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => { e.preventDefault(); toggle(product.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            isFav
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
              : 'bg-white/90 dark:bg-dark-800/90 text-slate-500 hover:text-red-500'
          }`}
        >
          <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
        </motion.button>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link to={`/products/${product.slug || product.id}`}>
          <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-tight mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-end gap-2 mb-2">
          <span className="font-display font-bold text-lg text-orange-500">
            {formatPrice(displayPrice)} <span className="text-sm font-normal text-slate-500">{t('common.currency')}</span>
          </span>
          {isPromo && (
            <span className="text-sm text-slate-400 line-through">{formatPrice(product.price)}</span>
          )}
        </div>

        {/* Installment */}
        {cheapestPlan && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            {t('products.monthlyFrom')}{' '}
            <span className="text-orange-500 font-semibold">{formatPrice(cheapestPlan.monthly)}</span>{' '}
            {t('common.currency')}/{t('product.months')}
          </p>
        )}

        {/* Promo countdown */}
        {is24h && product.promoExpiresAt && (
          <CountdownTimer expiresAt={product.promoExpiresAt} compact />
        )}

        {/* Stats */}
        <div className="flex items-center gap-3 mb-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Star size={11} className="text-yellow-400" />
            {product.sold} {t('products.purchases')}
          </span>
          <span className="flex items-center gap-1">
            <Users size={11} />
            {product.cartCount} {t('products.inCarts')}
          </span>
        </div>

        {/* Add to cart */}
        <motion.button
          whileHover={{ scale: outOfStock ? 1 : 1.02 }}
          whileTap={{ scale: outOfStock ? 1 : 0.97 }}
          onClick={() => !outOfStock && addItem(product)}
          disabled={outOfStock}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            outOfStock
              ? 'bg-slate-100 dark:bg-dark-700 text-slate-400 cursor-not-allowed'
              : inCart
              ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-500 border border-orange-200 dark:border-orange-800'
              : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700'
          }`}
        >
          {outOfStock ? (
            t('products.outOfStock')
          ) : inCart ? (
            <>
              <Zap size={14} />
              {t('products.inCart')}
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              {t('products.addToCart')}
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
