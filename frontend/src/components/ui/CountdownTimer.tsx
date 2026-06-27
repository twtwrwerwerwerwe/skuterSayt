import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { timeUntil } from '../../utils';

interface Props {
  expiresAt: string;
  compact?: boolean;
}

export default function CountdownTimer({ expiresAt, compact }: Props) {
  const { t } = useTranslation();
  const [time, setTime] = useState(timeUntil(expiresAt));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(timeUntil(expiresAt));
    }, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  if (!time) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 mb-3 text-xs">
        <Clock size={11} className="text-red-500" />
        <span className="text-red-500 font-semibold">
          {time.h.toString().padStart(2, '0')}:{time.m.toString().padStart(2, '0')}:{time.s.toString().padStart(2, '0')}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-4">
      <p className="text-xs text-red-600 dark:text-red-400 font-medium mb-2 flex items-center gap-1.5">
        <Clock size={12} />
        {t('product.promoEnds')}
      </p>
      <div className="flex items-center gap-3">
        {[
          { val: time.h, label: t('product.hours') },
          { val: time.m, label: t('product.minutes') },
          { val: time.s, label: t('product.seconds') },
        ].map(({ val, label }, i) => (
          <div key={i} className="text-center">
            <div className="bg-red-500 text-white font-display font-bold text-2xl w-14 h-14 rounded-xl flex items-center justify-center">
              {val.toString().padStart(2, '0')}
            </div>
            <p className="text-xs text-red-500 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
