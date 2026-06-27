import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Trash2, Upload, Save, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { productApi, uploadApi } from '../../services/api';
import { InlineLoader } from '../../components/ui/Loaders';

interface InstallmentPlanForm { months: string; monthly: string; }

const EMPTY_FORM = {
  name: '', description: '', price: '', quantity: '',
  enginePower: '', country: '', maxSpeed: '', tireSize: '',
  paymentMethods: ['cash', 'card'] as string[],
  images: [] as string[],
  installmentPlans: [] as InstallmentPlanForm[],
};

export default function AdminProductForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'new';

  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    productApi.getOne(id!).then(r => {
      const p = r.data.product;
      setForm({
        name: p.name, description: p.description,
        price: String(p.price), quantity: String(p.quantity),
        enginePower: p.enginePower, country: p.country,
        maxSpeed: p.maxSpeed, tireSize: p.tireSize,
        paymentMethods: p.paymentMethods, images: p.images,
        installmentPlans: p.installmentPlans.map((pl: any) => ({ months: String(pl.months), monthly: String(pl.monthly) })),
      });
    }).finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setUploading(true);
    try {
      const res = await uploadApi.upload(e.target.files);
      setForm(f => ({ ...f, images: [...f.images, ...res.data.urls] }));
      toast.success('Rasmlar yuklandi!');
    } catch { toast.error('Rasm yuklashda xatolik'); }
    finally { setUploading(false); }
  };

  const addImageUrl = () => {
    const url = prompt('Rasm URL manzilini kiriting:');
    if (url) setForm(f => ({ ...f, images: [...f.images, url] }));
  };

  const removeImage = (i: number) => setForm(f => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }));

  const togglePayment = (m: string) => setForm(f => ({
    ...f,
    paymentMethods: f.paymentMethods.includes(m)
      ? f.paymentMethods.filter(x => x !== m)
      : [...f.paymentMethods, m]
  }));

  const addPlan = () => setForm(f => ({ ...f, installmentPlans: [...f.installmentPlans, { months: '', monthly: '' }] }));
  const removePlan = (i: number) => setForm(f => ({ ...f, installmentPlans: f.installmentPlans.filter((_, idx) => idx !== i) }));
  const updatePlan = (i: number, field: 'months' | 'monthly', val: string) =>
    setForm(f => ({ ...f, installmentPlans: f.installmentPlans.map((p, idx) => idx === i ? { ...p, [field]: val } : p) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.images.length < 3) { toast.error('Kamida 3 ta rasm kerak!'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity),
        installmentPlans: form.installmentPlans.filter(p => p.months && p.monthly)
          .map(p => ({ months: parseInt(p.months), monthly: parseFloat(p.monthly) })),
      };
      if (isEdit) {
        await productApi.update(id!, payload);
        toast.success('Mahsulot yangilandi!');
      } else {
        await productApi.create(payload);
        toast.success('Mahsulot qo\'shildi!');
      }
      navigate('/admin/products');
    } catch (err: any) {
      toast.error(err.response?.data?.message || t('common.error'));
    } finally { setSaving(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><InlineLoader size={32} /></div>;

  const inputCls = "w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-dark-600 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all";

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {isEdit ? t('admin.edit') : t('admin.addProduct')}
        </h2>
        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/admin/products')} className="btn-secondary">
            <X size={16} /> {t('admin.cancel')}
          </button>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <InlineLoader size={16} /> : <Save size={16} />}
            {saving ? t('common.loading') : t('admin.save')}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Asosiy ma'lumotlar</h3>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.productName')} *</label>
              <input className={inputCls} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('product.description')} *</label>
              <textarea className={`${inputCls} resize-none h-28`} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.price')} (so'm) *</label>
                <input type="number" className={inputCls} value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required min="0" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t('admin.quantity')} *</label>
                <input type="number" className={inputCls} value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))} required min="0" />
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="card p-6 space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">{t('product.specs')}</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: t('product.enginePower'), key: 'enginePower', placeholder: '47 l.s.' },
                { label: t('product.country'), key: 'country', placeholder: 'Yaponiya' },
                { label: t('product.maxSpeed'), key: 'maxSpeed', placeholder: '180 km/h' },
                { label: t('product.tireSize'), key: 'tireSize', placeholder: '120/70-17' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{label}</label>
                  <input className={inputCls} placeholder={placeholder}
                    value={(form as any)[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    required />
                </div>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="card p-6 space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">{t('product.payment')}</h3>
            <div className="flex gap-3">
              {[
                { val: 'cash', label: t('product.cash') },
                { val: 'card', label: t('product.card') },
                { val: 'installment', label: t('product.installment') },
              ].map(({ val, label }) => (
                <button key={val} type="button" onClick={() => togglePayment(val)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                    form.paymentMethods.includes(val)
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-500'
                      : 'border-slate-200 dark:border-dark-600 text-slate-500 hover:border-orange-300'
                  }`}>
                  {label}
                </button>
              ))}
            </div>

            {form.paymentMethods.includes('installment') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Muddatli to'lov rejalari</p>
                  <button type="button" onClick={addPlan} className="btn-ghost text-xs text-orange-500 hover:bg-orange-50">
                    <Plus size={14} /> {t('admin.addInstallment')}
                  </button>
                </div>
                {form.installmentPlans.map((plan, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <input type="number" placeholder="Oy (masalan: 6)" className={`${inputCls} flex-1`}
                      value={plan.months} onChange={e => updatePlan(i, 'months', e.target.value)} />
                    <input type="number" placeholder="Oylik to'lov (so'm)" className={`${inputCls} flex-1`}
                      value={plan.monthly} onChange={e => updatePlan(i, 'monthly', e.target.value)} />
                    <button type="button" onClick={() => removePlan(i)} className="text-red-400 hover:text-red-600 p-2">
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right — images */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{t('admin.images')} (min 3)</h3>

            {/* Upload area */}
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-dark-600 rounded-xl p-6 cursor-pointer hover:border-orange-400 transition-colors mb-3">
              <Upload size={24} className="text-slate-400 mb-2" />
              <p className="text-sm text-slate-500">Rasmlarni yuklash</p>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG, WebP</p>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
            </label>

            <button type="button" onClick={addImageUrl} className="btn-ghost w-full text-sm mb-4">
              + URL orqali qo'shish
            </button>

            {uploading && (
              <div className="flex items-center justify-center gap-2 text-orange-500 py-2">
                <InlineLoader size={16} /> Yuklanmoqda...
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {form.images.map((img, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="relative group aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-dark-700">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <X size={12} />
                  </button>
                  {i === 0 && (
                    <span className="absolute bottom-1 left-1 text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded font-medium">Asosiy</span>
                  )}
                </motion.div>
              ))}
            </div>

            {form.images.length < 3 && (
              <p className="text-xs text-red-500 mt-2">⚠ Kamida {3 - form.images.length} ta rasm kerak</p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
