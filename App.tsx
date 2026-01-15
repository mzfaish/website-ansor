
import React, { useState, useEffect } from 'react';
import { User, UserRole, AuthState, Activity, Iuran } from './types';
import { MOCK_USER, MOCK_ADMIN, COLORS } from './constants';
import Layout from './components/Layout';
import MemberCard from './components/MemberCard';
import { getAnsorAssistantResponse } from './services/geminiService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  Search, Plus, Filter, Download, MessageSquare, 
  Send, UserPlus, LogIn, ChevronRight, Info, AlertCircle,
  ShieldCheck, Calendar, CreditCard
} from 'lucide-react';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null, isAuthenticated: false });
  const [activeTab, setActiveTab] = useState('/');
  const [isLoginView, setIsLoginView] = useState(true);
  
  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Mock Data States
  const [members, setMembers] = useState<User[]>([MOCK_USER]);
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', title: 'Diklatsar Banser Angkatan X', date: '2024-05-10', location: 'Jakarta', description: 'Pelatihan dasar kepemimpinan dan bela negara.', type: 'DIKLATSAR' },
    { id: '2', title: 'Majelis Dzikir Rijalul Ansor', date: '2024-05-15', location: 'Masjid Agung', description: 'Rutinan pembacaan sholawat dan dzikir.', type: 'MAJELIS' },
  ]);
  const [payments, setPayments] = useState<Iuran[]>([
    { id: 'p1', userId: 'ans-001', amount: 10000, date: '2024-01-01', status: 'PAID', month: 'Januari' },
    { id: 'p2', userId: 'ans-001', amount: 10000, date: '2024-02-01', status: 'PAID', month: 'Februari' },
    { id: 'p3', userId: 'ans-001', amount: 10000, date: '2024-03-01', status: 'PENDING', month: 'Maret' },
  ]);

  const handleLogin = (role: UserRole) => {
    const user = role === UserRole.ADMIN ? MOCK_ADMIN : MOCK_USER;
    setAuth({ user, isAuthenticated: true });
    setActiveTab('/');
  };

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: msg }]);
    setChatInput('');
    setIsTyping(true);

    const response = await getAnsorAssistantResponse(msg, auth.user);
    setChatMessages(prev => [...prev, { role: 'bot', text: response || 'Error' }]);
    setIsTyping(false);
  };

  if (!auth.isAuthenticated) {
    return (
      <div className="min-h-screen bg-emerald-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-md w-full z-10">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-amber-500 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-xl shadow-amber-500/20">
              <span className="text-3xl font-black text-emerald-900">GP</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">AnsorHub</h1>
            <p className="text-emerald-400">Sistem Informasi Keanggotaan Terpadu</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {isLoginView ? (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-slate-800">Selamat Datang Kembali</h2>
                  <p className="text-slate-500 text-sm">Masuk untuk akses dashboard Sahabat</p>
                </div>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => handleLogin(UserRole.MEMBER)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
                  >
                    <LogIn size={20} />
                    Masuk sebagai Anggota
                  </button>
                  <button 
                    onClick={() => handleLogin(UserRole.ADMIN)}
                    className="w-full bg-slate-800 hover:bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
                  >
                    <ShieldCheck size={20} className="text-amber-500" />
                    Portal Administrator
                  </button>
                </div>
                
                <div className="pt-6 border-t border-slate-100 flex items-center justify-center gap-2">
                  <p className="text-sm text-slate-500">Belum punya NIA?</p>
                  <button 
                    onClick={() => setIsLoginView(false)}
                    className="text-sm font-bold text-emerald-600 hover:underline"
                  >
                    Registrasi Baru
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-slate-800">Registrasi Sahabat Baru</h2>
                  <p className="text-slate-500 text-sm">Lengkapi data diri untuk pendaftaran</p>
                </div>
                <input className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Nama Lengkap" />
                <input className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="NIK" />
                <input className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Wilayah (PC)" />
                <button 
                  className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
                >
                  <UserPlus size={20} />
                  Kirim Pendaftaran
                </button>
                <button 
                  onClick={() => setIsLoginView(true)}
                  className="w-full py-3 text-slate-500 font-medium text-sm"
                >
                  Kembali ke Login
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-6 text-emerald-500/60 text-xs font-medium uppercase tracking-widest">
            <span>Bela Agama</span>
            <div className="w-1 h-1 bg-emerald-800 rounded-full"></div>
            <span>Bangsa</span>
            <div className="w-1 h-1 bg-emerald-800 rounded-full"></div>
            <span>Negeri</span>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-emerald-800 rounded-3xl p-6 md:p-10 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
        <div className="relative z-10 text-center md:text-left">
          <h1 className="text-3xl font-bold mb-2">Assalamu'alaikum, Sahabat {auth.user?.name}</h1>
          <p className="text-emerald-100 max-w-md">Senang melihat Anda kembali. Mari terus berkhidmat untuk agama dan bangsa.</p>
          <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
             <div className="px-4 py-2 bg-white/10 rounded-full border border-white/20 text-sm backdrop-blur-sm">NIA: {auth.user?.nia}</div>
             <div className="px-4 py-2 bg-amber-500 text-emerald-900 font-bold rounded-full text-sm">Status Aktif</div>
          </div>
        </div>
        <div className="relative z-10">
          <MemberCard user={auth.user!} />
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px]"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Kehadiran Kegiatan', value: '85%', sub: '+5% bulan ini', icon: <Calendar className="text-emerald-600" /> },
          { label: 'Status Iuran', value: 'Lancar', sub: 'Terakhir: Feb 2024', icon: <ShieldCheck className="text-amber-600" /> },
          { label: 'Poin Khidmat', value: '1.240', sub: 'Peringkat #12 PAC', icon: <Plus className="text-blue-600" /> },
          { label: 'Sertifikat', value: '4', sub: 'Diklatsar, PKL...', icon: <Download className="text-purple-600" /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl">{stat.icon}</div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.sub}</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">Kegiatan Terdekat</h3>
            <button className="text-sm font-bold text-emerald-600 flex items-center gap-1">Lihat Semua <ChevronRight size={16}/></button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {activities.map(act => (
              <div key={act.id} className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center hover:bg-emerald-50/30 transition-colors">
                <div className="w-full sm:w-24 h-24 bg-emerald-100 rounded-2xl flex flex-col items-center justify-center text-emerald-800">
                  <span className="text-xs uppercase font-bold">Mei</span>
                  <span className="text-3xl font-black">{act.date.split('-')[2]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded uppercase">{act.type}</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800">{act.title}</h4>
                  <div className="flex items-center gap-4 text-slate-500 text-sm mt-1">
                    <span className="flex items-center gap-1"><Calendar size={14}/> {act.date}</span>
                    <span className="flex items-center gap-1"><Search size={14}/> {act.location}</span>
                  </div>
                </div>
                <button className="px-6 py-2 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-colors shrink-0">Ikut Serta</button>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant Sidebar Widget */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-emerald-900"><MessageSquare size={20}/></div>
             <div>
               <h3 className="font-bold text-slate-800 leading-none">Asisten AnsorBot</h3>
               <p className="text-xs text-slate-500 mt-1">Tanya apa saja tentang organisasi</p>
             </div>
          </div>
          
          <div className="flex-1 bg-slate-50 rounded-2xl p-4 mb-4 overflow-y-auto max-h-[400px] space-y-4">
            {chatMessages.length === 0 && (
              <div className="text-center py-10 opacity-50">
                <Info className="mx-auto mb-2" size={24} />
                <p className="text-xs">Tanyakan aturan PD/PRT, tugas Banser, atau info kegiatan Sahabat.</p>
              </div>
            )}
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none animate-pulse text-xs text-slate-400">
                  Mengetik...
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <input 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ketik pesan..." 
              className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" 
            />
            <button 
              onClick={handleSendMessage}
              disabled={isTyping}
              className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Iuran Sahabat</h1>
          <p className="text-slate-500">History dan administrasi keuangan keanggotaan.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          <CreditCard size={20} /> Bayar Iuran
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 overflow-hidden">
          <h3 className="font-bold mb-4">Riwayat Iuran</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <th className="pb-4 font-bold">Bulan</th>
                  <th className="pb-4 font-bold">Tanggal</th>
                  <th className="pb-4 font-bold">Nominal</th>
                  <th className="pb-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {payments.map(p => (
                  <tr key={p.id} className="border-b border-slate-50 last:border-none">
                    <td className="py-4 font-semibold text-slate-700">{p.month}</td>
                    <td className="py-4 text-slate-500">{p.date}</td>
                    <td className="py-4 font-bold">Rp {p.amount.toLocaleString()}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        p.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 text-white rounded-3xl p-6 relative overflow-hidden">
             <div className="relative z-10">
                <p className="text-emerald-300 text-sm mb-1">Total Khidmat Infaq</p>
                <h2 className="text-3xl font-black">Rp 120.000</h2>
                <div className="mt-8 flex items-center justify-between text-xs font-bold text-emerald-200">
                  <span>Target Tahunan</span>
                  <span>75% Tercapai</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full mt-2">
                  <div className="bg-amber-500 h-full rounded-full w-[75%]"></div>
                </div>
             </div>
             <ShieldCheck size={100} className="absolute -bottom-4 -right-4 opacity-10 text-white" />
          </div>
          
          <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100">
            <div className="flex gap-4 items-start">
               <AlertCircle className="text-amber-600 shrink-0" size={24} />
               <div>
                  <h4 className="font-bold text-amber-900 mb-1 text-sm">Informasi Iuran</h4>
                  <p className="text-xs text-amber-800 leading-relaxed">Iuran Sahabat dikelola untuk operasional kegiatan dan bantuan sosial bagi Sahabat yang membutuhkan. Syukron Katsir atas khidmatnya.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdminMembers = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Kelola Data Anggota</h1>
          <p className="text-slate-500">Total {members.length} anggota terdaftar di wilayah ini.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input className="bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Cari NIA/Nama..." />
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
            <Plus size={18}/> Tambah
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr className="text-left text-xs uppercase tracking-wider text-slate-500 font-bold">
                <th className="px-6 py-4">Nama Sahabat</th>
                <th className="px-6 py-4">NIA</th>
                <th className="px-6 py-4">Wilayah</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {members.map(m => (
                <tr key={m.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">{m.name[0]}</div>
                      <span className="font-semibold">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-500">{m.nia}</td>
                  <td className="px-6 py-4 text-slate-500">{m.branch}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black">AKTIF</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-emerald-600 font-bold hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case '/': return renderDashboard();
      case '/profile': return <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200"><h2 className="text-xl font-bold">Halaman Profil Sahabat</h2><p className="text-slate-400">Dalam pengembangan</p></div>;
      case '/member-card': return (
        <div className="flex flex-col items-center justify-center space-y-8 min-h-[60vh]">
          <h1 className="text-2xl font-bold">Kartu Tanda Anggota Digital</h1>
          <MemberCard user={auth.user!} />
          <button className="bg-slate-800 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-slate-200">
             <Download size={20}/> Download KTA (PDF)
          </button>
        </div>
      );
      case '/activities': return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {activities.map(act => (
             <div key={act.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wider">{act.type}</span>
                    <Calendar className="text-slate-300" size={20} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2">{act.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{act.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                    <Search size={14}/> <span>{act.location}</span>
                  </div>
                  <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">Daftar Sekarang</button>
                </div>
             </div>
           ))}
        </div>
      );
      case '/payments': return renderPayments();
      case '/admin/members': return renderAdminMembers();
      default: return renderDashboard();
    }
  };

  return (
    <Layout 
      user={auth.user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
