import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Clock, PlayCircle, CheckCircle, XCircle, 
  User, LayoutDashboard, Settings, LogOut, Menu, X, ChevronRight, BarChart, 
  FileText, Award, Lock, Unlock
} from 'lucide-react';

// --- EDIT TEKS HALAMAN MUKA DI SINI ---
const LANDING_PAGE_CONTENT = {
  heroTitle: "Taklukkan Ujian Bahasa Inggris Anda",
};
// --------------------------------------

// Dummy Data untuk soal MVP
const mockTestPackages = [
  { id: 'pkg1', name: 'AcEPT Prediction - Free Trial', type: 'free' },
  { id: 'pkg2', name: 'AcEPT Premium Test #1', type: 'premium' },
  { id: 'pkg3', name: 'TOEFL-Like Premium #1', type: 'premium' }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const Navbar = () => (
    <nav className="flex justify-between items-center py-6 px-10 bg-white border-b border-slate-100">
      <div className="text-2xl font-black text-tosca-600 tracking-tighter">SPEAKEASY<span className="text-slate-800">TEAM</span></div>
      <div className="hidden md:flex gap-8 font-medium text-slate-600">
        <button onClick={() => setCurrentPage('landing')} className="hover:text-blue-600">Beranda</button>
        <button className="hover:text-blue-600">Paket Tes</button>
        <button className="hover:text-blue-600">Tentang</button>
      </div>
      <button onClick={() => setCurrentPage('dashboard')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition">
        Masuk
      </button>
    </nav>
  );

  const LandingPage = () => (
    <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 px-6 py-20 text-center">
      <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 max-w-2xl leading-tight">
        {LANDING_PAGE_CONTENT.heroTitle}
      </h1>
      <button 
        onClick={() => setCurrentPage('dashboard')}
        className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 shadow-xl transition"
      >
        Mulai Latihan Sekarang
      </button>
    </div>
  );

  const UserDashboard = () => (
    <div className="p-10 bg-slate-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">Selamat Datang, Peserta</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockTestPackages.map((pkg) => (
          <div key={pkg.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${pkg.type === 'free' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {pkg.type.toUpperCase()}
              </span>
              {pkg.type === 'premium' ? <Lock size={16} className="text-slate-400" /> : <Unlock size={16} className="text-green-500" />}
            </div>
            <h3 className="font-bold text-lg mb-2">{pkg.name}</h3>
            <button onClick={() => setCurrentPage('test')} className="mt-4 w-full bg-blue-50 text-blue-600 py-2 rounded-lg font-bold hover:bg-blue-100 transition">
              {pkg.type === 'free' ? 'Mulai Tes' : 'Buka Paket'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {currentPage !== 'test' && <Navbar />}
      {currentPage === 'landing' && <LandingPage />}
      {currentPage === 'dashboard' && <UserDashboard />}
    </div>
  );
}
