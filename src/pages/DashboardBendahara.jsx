import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SidebarBendahara from '../components/SidebarBendahara';

const DashboardBendahara = () => {
  const [summary, setSummary] = useState({
    totalKas: 0,
    totalMasuk: 0,
    totalKeluar: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/keuangan/summary/bulanan', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setSummary(response.data);
      } catch (error) {
        console.error('Gagal memuat ringkasan keuangan:', error);
      }
    };

    fetchSummary();
  }, []);

  return (
    <div className="min-h-screen flex font-[Poppins] bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <SidebarBendahara />

      {/* Main Content */}
      <div className="w-4/5 p-10">
        <h2 className="text-3xl font-bold mb-8 text-yellow-600">Dashboard Bendahara</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Kas Gereja</h3>
            <p className="text-2xl font-bold text-yellow-600">
              Rp {summary.totalKas.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Pemasukan Bulan Ini</h3>
            <p className="text-2xl font-bold text-green-600">
              Rp {summary.totalMasuk.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Pengeluaran Bulan Ini</h3>
            <p className="text-2xl font-bold text-red-600">
              Rp {summary.totalKeluar.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardBendahara;
