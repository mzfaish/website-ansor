
export enum UserRole {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  nia: string; // Nomor Induk Anggota
  role: UserRole;
  address: string;
  branch: string; // PC (Pengurus Cabang)
  district: string; // PAC (Pengurus Anak Cabang)
  joinDate: string;
  avatar?: string;
}

export interface Iuran {
  id: string;
  userId: string;
  amount: number;
  date: string;
  status: 'PAID' | 'PENDING';
  month: string;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'DIKLATSAR' | 'MAJELIS' | 'SOSIAL' | 'RAPAT';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
