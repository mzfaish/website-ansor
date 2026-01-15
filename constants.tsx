
import React from 'react';
import { Shield, Users, CreditCard, Calendar, LayoutDashboard, Settings, User as UserIcon } from 'lucide-react';

export const COLORS = {
  primary: '#065f46', // Emerald 800 (Ansor Green)
  secondary: '#f59e0b', // Amber 500 (Ansor Gold)
  accent: '#10b981',
};

export const MOCK_USER: any = {
  id: 'ans-001',
  name: 'Ahmad Muzakki',
  email: 'muzakki@ansor.id',
  nia: '32.73.01.001.2023',
  role: 'MEMBER',
  address: 'Jl. Kebangsaan No. 45, Jakarta',
  branch: 'PC GP Ansor Jakarta Selatan',
  district: 'PAC Tebet',
  joinDate: '2023-01-15',
  avatar: 'https://picsum.photos/seed/ansor/200'
};

export const MOCK_ADMIN: any = {
  id: 'adm-001',
  name: 'Admin Pusat',
  email: 'admin@ansor.id',
  nia: '00.00.00.000.0000',
  role: 'ADMIN',
  address: 'Kantor Pusat GP Ansor, Jakarta',
  branch: 'PP GP Ansor',
  district: 'Nasional',
  joinDate: '2010-01-01',
  avatar: 'https://picsum.photos/seed/admin/200'
};

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { label: 'Profil Saya', icon: <UserIcon size={20} />, path: '/profile' },
  { label: 'Kartu Anggota', icon: <CreditCard size={20} />, path: '/member-card' },
  { label: 'Kegiatan', icon: <Calendar size={20} />, path: '/activities' },
  { label: 'Iuran', icon: <Shield size={20} />, path: '/payments' },
];

export const ADMIN_NAV_ITEMS = [
  { label: 'Kelola Anggota', icon: <Users size={20} />, path: '/admin/members' },
  { label: 'Rekap Iuran', icon: <CreditCard size={20} />, path: '/admin/payments' },
  { label: 'Update Kegiatan', icon: <Calendar size={20} />, path: '/admin/activities' },
  { label: 'Pengaturan', icon: <Settings size={20} />, path: '/admin/settings' },
];
