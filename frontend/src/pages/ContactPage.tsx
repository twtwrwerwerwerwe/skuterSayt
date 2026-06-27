import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Xabaringiz yuborildi! Tez orada bog'lanamiz.");
      setForm({ name: '', phone: '', message: '' });
      setSending(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="section-title mb-3">{t('contact.title')}</motion.h1>
          <p className="text-slate-500 dark:text-slate-400">{t('contact.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map placeholder + info */}
          <div>
            <div className="rounded-2xl overflow-hidden mb-6 h-64 bg-slate-200 dark:bg-dark-700 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.0!2d69.2401!3d41.2995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE3JzU4LjIiTiA2OcKwMTQnMjQuNCJF!5e0!3m2!1suz!2suz!4v1"
                width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen
                title="map"
              />
            </div>
            <div className="card p-6 space-y-4">
              {[
                { icon: <Phone size={18} className="text-orange-500" />, label: "Telefon", val: "+998 90 123 45 67" },
                { icon: <Send size={18} className="text-orange-500" />, label: "Telegram", val: "@motouz_support" },
                { icon: <MapPin size={18} className="text-orange-500" />, label: t('contact.address'), val: t('contact.location') },
                { icon: <Clock size={18} className="text-orange-500" />, label: t('contact.workHours'), val: t('contact.workHoursValue') },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                    <p className="font-medium text-slate-900 dark:text-white">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleSubmit} className="card p-8 space-y-5">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare size={20} className="text-orange-500" /> Xabar yuborish
            </h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.name')}</label>
              <input type="text" className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.phone')}</label>
              <input type="tel" className="input" placeholder="+998 xx xxx xx xx" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t('contact.message')}</label>
              <textarea className="input resize-none h-32" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full">
              <Send size={16} />
              {sending ? 'Yuborilmoqda...' : t('contact.send')}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
