import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import SidebarBendahara from '../components/SidebarBendahara';

const KeuanganTabs = () => {
  const [keuangan, setKeuangan] = useState([]);
  const [activeTab, setActiveTab] = useState('PEMASUKAN');

  useEffect(() => {
    fetchKeuangan();
  }, []);

  const fetchKeuangan = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/keuangan', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setKeuangan(response.data);
    } catch (error) {
      console.error('Error fetching keuangan:', error);
      toast.error('Gagal memuat data keuangan.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus transaksi ini?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/keuangan/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Transaksi berhasil dihapus.');
        fetchKeuangan();
      } catch (error) {
        console.error('Gagal menghapus transaksi:', error);
        toast.error('Gagal menghapus transaksi.');
      }
    }
  };

  const handleEdit = (item) => {
    window.location.href = `/bendahara/edit-transaksi/${item.id}`;
  };

  const filteredData = keuangan.filter((item) => item.jenis === activeTab);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      {/* Sidebar */}
      <SidebarBendahara />

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-yellow-600">
            Riwayat {activeTab === 'PEMASUKAN' ? 'Pemasukan' : 'Pengeluaran'} Gereja
          </h2>

          {/* Tab Buttons */}
          <div className="flex space-x-4 mb-6">
            {['PEMASUKAN', 'PENGELUARAN'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded font-semibold ${
                  activeTab === tab ? 'bg-yellow-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Table */}
          {filteredData.length === 0 ? (
            <p className="text-gray-500">Belum ada data {activeTab.toLowerCase()}.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-yellow-500 text-white">
                    <th className="p-3 text-left">No</th>
                    <th className="p-3 text-left">Tanggal</th>
                    <th className="p-3 text-left">Keterangan</th>
                    <th className="p-3 text-right">Nominal</th>
                    <th className="p-3 text-center">Jenis</th>
                    <th className="p-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={item.id} className="border-b hover:bg-gray-100">
                      <td className="p-3">{index + 1}</td>
                      <td className="p-3">{new Date(item.tanggal).toLocaleDateString()}</td>
                      <td className="p-3">{item.keterangan}</td>
                      <td className="p-3 text-right">
                        Rp {item.jumlah.toLocaleString('id-ID')}
                      </td>
                      <td
                        className={`p-3 text-center font-semibold ${
                          item.jenis === 'PEMASUKAN' ? 'text-green-600' : 'text-red-500'
                        }`}
                      >
                        {item.jenis}
                      </td>
                      <td className="p-3 text-center space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default KeuanganTabs;
