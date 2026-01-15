
import React, { useState } from 'react';
import { Menu, X, LogOut, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, ADMIN_NAV_ITEMS, COLORS } from '../constants';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isAdmin = user?.role === UserRole.ADMIN;
  const navItems = isAdmin ? [...NAV_ITEMS, ...ADMIN_NAV_ITEMS] : NAV_ITEMS;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 w-64 bg-emerald-900 text-white z-50 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-emerald-900">GP</div>
            <div>
              <h1 className="font-bold text-xl leading-none">AnsorHub</h1>
              <p className="text-emerald-400 text-xs mt-1">SI-Anggota Digital</p>
            </div>
          </div>
        </div>

        <nav className="mt-6 px-4 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setActiveTab(item.path);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${activeTab === item.path 
                  ? 'bg-amber-500 text-emerald-950 font-semibold' 
                  : 'text-emerald-100 hover:bg-emerald-800'}
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-emerald-800 bg-emerald-950/50">
          <div className="flex items-center gap-3 mb-4">
            <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-amber-500" />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-xs text-emerald-400 truncate">{user?.district}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors text-sm font-medium"
          >
            <LogOut size={16} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <button 
            className="lg:hidden text-emerald-900"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex-1 hidden md:block">
            <h2 className="font-semibold text-slate-800">
              {navItems.find(i => i.path === activeTab)?.label || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="text-xs text-slate-500 font-medium">Bela Agama Bangsa Negeri</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">GP ANSOR</p>
             </div>
             <button className="p-2 bg-emerald-50 text-emerald-700 rounded-full hover:bg-emerald-100 transition-colors">
                <MessageCircle size={20} />
             </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
