// components/SidebarBendahara.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SidebarBendahara = () => {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState({ pemasukanPengeluaran: false });

  const toggleDropdown = (menu) => {
    setDropdown((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="w-1/5 min-h-screen bg-yellow-500 p-6 flex flex-col justify-between font-[Poppins]">
      <div>
        <h1 className="text-xl font-bold text-white mb-8">GSPDI Filadelfia Suro</h1>
        <nav className="space-y-3">
          <a href="/bendahara/dashboard" className="block text-white hover:text-gray-100">Dashboard</a>
          <div>
            <button
              onClick={() => toggleDropdown('pemasukanPengeluaran')}
              className="text-white w-full text-left hover:text-gray-100"
            >
              Pemasukan / Pengeluaran
            </button>
            {dropdown.pemasukanPengeluaran && (
              <div className="ml-4 space-y-2 mt-1">
                <a href="/bendahara/tambah-pemasukan-pengeluaran" className="block text-sm text-white hover:text-gray-100">Tambah</a>
                <a href="/bendahara/riwayat-keuangan" className="block text-sm text-white hover:text-gray-100">Riwayat Keuangan</a>
                <a href="/bendahara/cetak-laporan" className="block text-sm text-white hover:text-gray-100">Cetak Laporan</a>
              </div>
            )}
          </div>
        </nav>
      </div>
      <button onClick={handleLogout} className="text-white hover:text-gray-100">Logout</button>
    </div>
  );
};

export default SidebarBendahara;
