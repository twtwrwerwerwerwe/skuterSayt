import { useState } from 'react';
import { Settings, Lock, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { authApi } from '../../services/api';
import { InlineLoader } from '../../components/ui/Loaders';
import { useAuthStore } from '../../store';

export default function AdminSettings() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const [passForm, setPassForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) { toast.error('Yangi parollar mos emas'); return; }
    if (passForm.newPassword.length < 6) { toast.error('Parol kamida 6 ta belgidan iborat bo\'lishi kerak'); return; }
    setSaving(true);
    try {
      await authApi.changePassword(passForm.currentPassword, passForm.newPassword);
      toast.success('Parol o\'zgartirildi!');
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch { toast.error('Joriy parol noto\'g\'ri'); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-dark-600 rounded-xl text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <div className="max-w-lg">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Settings className="text-orange-500" size={22} /> {t('admin.settings')}
      </h2>

      {/* Profile info */}
      <div className="card p-6 mb-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Admin hisob</h3>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white font-display text-2xl font-bold">
            {user?.email?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{user?.email}</p>
            <p className="text-sm text-slate-500">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Password change */}
      <div className="card p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Lock size={16} className="text-orange-500" /> Parolni o'zgartirish
        </h3>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Joriy parol</label>
            <input type="password" className={inputCls} value={passForm.currentPassword}
              onChange={e => setPassForm(f => ({ ...f, currentPassword: e.target.value }))} required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Yangi parol</label>
            <input type="password" className={inputCls} value={passForm.newPassword}
              onChange={e => setPassForm(f => ({ ...f, newPassword: e.target.value }))} required minLength={6} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">Yangi parolni tasdiqlang</label>
            <input type="password" className={inputCls} value={passForm.confirmPassword}
              onChange={e => setPassForm(f => ({ ...f, confirmPassword: e.target.value }))} required />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? <InlineLoader size={16} /> : <Save size={16} />}
            {saving ? t('common.loading') : 'Saqlash'}
          </button>
        </form>
      </div>
    </div>
  );
}
