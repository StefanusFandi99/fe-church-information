import React, { useState } from 'react';
import axios from 'axios';
import SidebarSekretaris from '../components/SidebarSekretaris';

const TambahJemaat = () => {
  const [namaLengkap, setNamaLengkap] = useState('');
  const [alamat, setAlamat] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [nomorHp, setNomorHp] = useState('');
  const [statusKeanggotaan, setStatusKeanggotaan] = useState(true);
  const [img, setImg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Token tidak ditemukan, silakan login kembali.');
        return;
      }

      const formData = new FormData();
      formData.append('namaLengkap', namaLengkap);
      formData.append('alamat', alamat);
      formData.append('tanggalLahir', tanggalLahir);
      formData.append('nomorHp', nomorHp);
      formData.append('statusKeanggotaan', statusKeanggotaan); // akan dikirim sebagai string "true"/"false"
      if (img) {
        formData.append('img', img);
      }

      const response = await axios.post('http://localhost:5000/api/jemaat', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          // jangan set Content-Type biarkan axios atur otomatis
        },
      });

      console.log('Response:', response.data);
      alert('Jemaat berhasil ditambahkan!');
      // reset form
      setNamaLengkap('');
      setAlamat('');
      setTanggalLahir('');
      setNomorHp('');
      setStatusKeanggotaan(true);
      setImg(null);
      e.target.reset();
    } catch (error) {
      console.error('Error:', error.response ? error.response.data : error.message);
      alert('Gagal menambahkan jemaat.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />

      <div className="w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Tambah Jemaat</h2>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md text-black">
          <div>
            <label className="block text-sm font-semibold mb-1">Nama Lengkap</label>
            <input
              type="text"
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Alamat</label>
            <textarea
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              rows={4}
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Tanggal Lahir</label>
            <input
              type="date"
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Nomor HP</label>
            <input
              type="text"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Status Keanggotaan</label>
            <select
              value={statusKeanggotaan}
              onChange={(e) => setStatusKeanggotaan(e.target.value === 'true')}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="true">Aktif</option>
              <option value="false">Tidak Aktif</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Foto Jemaat</label>
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2 border rounded"
              onChange={(e) => {
                if (e.target.files.length > 0) {
                  setImg(e.target.files[0]);
                }
              }}
            />
          </div>

          <button type="submit" className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
            Tambah Jemaat
          </button>
        </form>
      </div>
    </div>
  );
};

export default TambahJemaat;
