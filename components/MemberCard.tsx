
import React from 'react';
import { User } from '../types';
import { ShieldCheck, QrCode } from 'lucide-react';

interface MemberCardProps {
  user: User;
}

const MemberCard: React.FC<MemberCardProps> = ({ user }) => {
  return (
    <div className="w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl overflow-hidden shadow-2xl flex flex-col relative bg-[#064e3b] text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
             <circle cx="20" cy="20" r="1" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      {/* Header */}
      <div className="h-1/4 bg-[#065f46] px-6 flex items-center justify-between border-b border-amber-500/30">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-bold text-emerald-900">GP</div>
           <div>
             <h3 className="font-bold text-sm tracking-tighter">GERAKAN PEMUDA ANSOR</h3>
             <p className="text-[8px] tracking-widest opacity-80 uppercase font-medium">Sahabat Sejati, Khidmat Tanpa Henti</p>
           </div>
        </div>
        <ShieldCheck className="text-amber-500" size={24} />
      </div>

      {/* Body */}
      <div className="flex-1 p-6 flex gap-6 relative z-10">
        <div className="w-1/3 aspect-[3/4] bg-emerald-800 rounded-lg border-2 border-amber-500 overflow-hidden shadow-inner flex items-center justify-center">
          {user.avatar ? (
            <img src={user.avatar} alt="Photo" className="w-full h-full object-cover" />
          ) : (
            <span className="text-4xl">👤</span>
          )}
        </div>
        
        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <p className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider">Nama Lengkap</p>
            <h4 className="font-bold text-lg leading-tight truncate">{user.name}</h4>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div>
              <p className="text-[8px] text-emerald-300 uppercase font-bold">NIA</p>
              <p className="text-xs font-mono font-semibold">{user.nia}</p>
            </div>
            <div>
               <p className="text-[8px] text-emerald-300 uppercase font-bold">Jabatan</p>
               <p className="text-xs font-semibold">{user.role === 'ADMIN' ? 'Pengurus' : 'Anggota'}</p>
            </div>
            <div>
              <p className="text-[8px] text-emerald-300 uppercase font-bold">Wilayah</p>
              <p className="text-xs font-semibold truncate">{user.branch}</p>
            </div>
            <div>
              <p className="text-[8px] text-emerald-300 uppercase font-bold">Berlaku</p>
              <p className="text-xs font-semibold">Seumur Hidup</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / QR */}
      <div className="h-12 bg-white/5 px-6 flex items-center justify-between border-t border-white/10">
         <p className="text-[10px] italic opacity-60">Diterbitkan secara elektronik oleh AnsorHub</p>
         <QrCode size={20} className="text-white opacity-80" />
      </div>
    </div>
  );
};

export default MemberCard;
