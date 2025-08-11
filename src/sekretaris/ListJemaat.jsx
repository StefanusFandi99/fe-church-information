import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import SidebarSekretaris from '../components/SidebarSekretaris';

const ListJemaat = () => {
  const [jemaatList, setJemaatList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null); // optional untuk loading delete
  const navigate = useNavigate();

  useEffect(() => {
    fetchJemaat();
  }, []);

  const fetchJemaat = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/jemaat', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJemaatList(response.data);
    } catch (error) {
      console.error('Error fetching jemaat:', error);
      alert('Gagal memuat data jemaat');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jemaatId) => {
    if (window.confirm('Yakin ingin menghapus data jemaat ini?')) {
      try {
        setDeletingId(jemaatId);
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/jemaat/${jemaatId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert('Data jemaat berhasil dihapus');
        fetchJemaat();
      } catch (error) {
        console.error('Error menghapus jemaat:', error);
        alert('Gagal menghapus data jemaat');
      } finally {
        setDeletingId(null);
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="w-4/5 p-8 overflow-auto">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Daftar Jemaat</h2>
        {loading ? (
          <p>Loading...</p>
        ) : jemaatList.length === 0 ? (
          <p className="text-center text-gray-300">Tidak ada data jemaat</p>
        ) : (
          <div className="space-y-4">
            {jemaatList.map((jemaat, index) => (
              <div
                key={jemaat.id}
                className="flex items-start bg-white text-black rounded-lg p-4 shadow-md"
              >
                {/* Nomor */}
                <div className="w-8 text-center font-semibold text-lg text-gray-800">
                  {index + 1}
                </div>

                {/* Gambar */}
                <img
                  src={
                    jemaat.img
                      ? `http://localhost:5000/${jemaat.img.startsWith('/') ? jemaat.img.slice(1) : jemaat.img}`
                      : 'https://via.placeholder.com/64?text=No+Image'
                  }
                  alt={jemaat.namaLengkap}
                  className="w-16 h-16 rounded-full object-cover mx-4"
                />

                {/* Detail Jemaat */}
                <div className="flex-1 space-y-1">
                  <p className="font-bold text-lg">{jemaat.namaLengkap}</p>
                  <p>No HP: {jemaat.nomorHp}</p>
                  <p>Alamat: {jemaat.alamat}</p>
                  <p>
                    Tanggal Lahir:{' '}
                    {jemaat.tanggalLahir
                      ? new Date(jemaat.tanggalLahir).toLocaleDateString('id-ID')
                      : '-'}
                  </p>
                  <p>
                    Status Keanggotaan:{' '}
                    {jemaat.statusKeanggotaan ? 'Aktif' : 'Tidak Aktif'}
                  </p>
                </div>

                {/* Tombol aksi */}
                <div className="flex flex-col justify-center space-y-2 ml-4">
                  <button
                    onClick={() => navigate(`/jemaat/edit/${jemaat.id}`)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(jemaat.id)}
                    disabled={deletingId === jemaat.id}
                    className={`px-3 py-1 rounded text-white ${
                      deletingId === jemaat.id
                        ? 'bg-red-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {deletingId === jemaat.id ? 'Menghapus...' : 'Hapus'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListJemaat;
