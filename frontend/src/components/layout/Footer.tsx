import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Send, Instagram, Facebook } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 dark:bg-dark-950 text-slate-300 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold">M</span>
              </div>
              <span className="font-display text-2xl font-bold text-white">
                MOTO<span className="text-orange-500">UZ</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              O'zbekistonning eng yaxshi mototsikl va skuter savdo markazi. Premium sifat, qulay narxlar.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: <Instagram size={18} />, href: '#' },
                { icon: <Facebook size={18} />, href: '#' },
                { icon: <Send size={18} />, href: '#' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-9 h-9 bg-slate-800 hover:bg-orange-500 text-slate-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Sahifalar</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/products', label: t('nav.products') },
                { to: '/cart', label: t('nav.cart') },
                { to: '/contact', label: t('nav.contact') },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-orange-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Aloqa</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Phone size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <Send size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>@motouz_support</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>{t('contact.location')}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4">Ish vaqti</h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400 mb-3">
              <Clock size={16} className="text-orange-500 mt-0.5 shrink-0" />
              <div>
                <p>Dushanba – Shanba</p>
                <p className="text-white font-medium">9:00 – 18:00</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-slate-800 rounded-xl">
              <p className="text-xs text-slate-500 mb-1">Telegram orqali buyurtma</p>
              <a
                href="https://t.me/motouz"
                className="text-sm text-orange-400 hover:text-orange-300 font-medium transition-colors"
              >
                @motouz_official →
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">© 2024 MotoUZ. Barcha huquqlar himoyalangan.</p>
          <p className="text-xs text-slate-600">Premium Mototsikl va Skuter Do'koni</p>
        </div>
      </div>
    </footer>
  );
}
