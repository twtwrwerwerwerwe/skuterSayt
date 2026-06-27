import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Package, PlusCircle, ShoppingBag, Tag, Warehouse, Bell, Settings, LogOut, Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store';

const NAV = [
  { to: '/admin', icon: <LayoutDashboard size={18} />, key: 'admin.dashboard', exact: true },
  { to: '/admin/products', icon: <Package size={18} />, key: 'admin.products' },
  { to: '/admin/products/new', icon: <PlusCircle size={18} />, key: 'admin.addProduct' },
  { to: '/admin/orders', icon: <ShoppingBag size={18} />, key: 'admin.orders' },
  { to: '/admin/promotions', icon: <Tag size={18} />, key: 'admin.promotions' },
  { to: '/admin/inventory', icon: <Warehouse size={18} />, key: 'admin.inventory' },
  { to: '/admin/settings', icon: <Settings size={18} />, key: 'admin.settings' },
];

interface Props { children: React.ReactNode }

export default function AdminLayout({ children }: Props) {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  const Sidebar = () => (
    <div className="h-full flex flex-col bg-slate-900 dark:bg-dark-950 text-white w-64">
      <div className="p-5 border-b border-white/10">
        <Link to="/" className="font-display text-xl font-bold">
          MOTO<span className="text-orange-500">UZ</span>
          <span className="text-xs font-normal text-slate-500 ml-2">Admin</span>
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {NAV.map(item => (
          <Link key={item.to} to={item.to} onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isActive(item.to, item.exact)
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.icon}
            <span className="flex-1">{t(item.key)}</span>
            {isActive(item.to, item.exact) && <ChevronRight size={14} />}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-sm font-bold">
            {user?.email?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-300 truncate">{user?.email}</p>
            <p className="text-xs text-slate-500">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
          <LogOut size={16} /> {t('auth.logout')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-dark-900 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex shrink-0"><Sidebar /></div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 z-50 lg:hidden">
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-dark-800 border-b border-slate-200 dark:border-dark-700 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-700">
            <Menu size={20} />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold text-slate-900 dark:text-white text-sm">
              {NAV.find(n => isActive(n.to, n.exact))
                ? t(NAV.find(n => isActive(n.to, n.exact))!.key)
                : 'Admin Panel'}
            </h1>
          </div>
          <Link to="/" className="text-sm text-orange-500 hover:text-orange-600 font-medium">Saytga o'tish →</Link>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
