import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditJemaat = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [namaLengkap, setNamaLengkap] = useState('');
  const [alamat, setAlamat] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [nomorHp, setNomorHp] = useState('');
  const [statusKeanggotaan, setStatusKeanggotaan] = useState(true);
  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJemaat = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Silakan login terlebih dahulu.');
        return navigate('/login');
      }

      try {
        const response = await axios.get(`http://localhost:5000/api/jemaat/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = response.data;
        setNamaLengkap(data.namaLengkap);
        setAlamat(data.alamat);
        setTanggalLahir(new Date(data.tanggalLahir).toISOString().split('T')[0]);
        setNomorHp(data.nomorHp);
        setStatusKeanggotaan(data.statusKeanggotaan);
        setPreview(data.img ? `http://localhost:5000${data.img.startsWith('/') ? '' : '/'}${data.img}` : null);
      } catch (error) {
        console.error('Error fetching jemaat:', error);

        const status = error.response?.status;
        if (status === 401 || status === 403) {
          alert('Sesi login Anda sudah berakhir atau akses ditolak. Silakan login kembali.');
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          alert('Gagal memuat data jemaat.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchJemaat();
  }, [id, navigate]);

  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      setImg(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Silakan login terlebih dahulu.');
      return navigate('/login');
    }

    try {
      const formData = new FormData();
      formData.append('namaLengkap', namaLengkap);
      formData.append('alamat', alamat);
      formData.append('tanggalLahir', tanggalLahir);
      formData.append('nomorHp', nomorHp);
      formData.append('statusKeanggotaan', statusKeanggotaan); // Boolean dikirim sebagai string
      if (img) {
        formData.append('img', img);
      }

      await axios.put(`http://localhost:5000/api/jemaat/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert('Data jemaat berhasil diperbarui!');
      navigate('/jemaat/list'); // sesuaikan rute setelah update selesai
    } catch (error) {
      console.error('Error updating jemaat:', error);
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        alert('Sesi login Anda sudah habis atau tidak diizinkan. Silakan login kembali.');
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        alert('Gagal memperbarui data jemaat.');
      }
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Loading Data Jemaat...</h2>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Edit Jemaat</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Nama Lengkap</label>
          <input
            type="text"
            value={namaLengkap}
            onChange={(e) => setNamaLengkap(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Alamat</label>
          <textarea
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Tanggal Lahir</label>
          <input
            type="date"
            value={tanggalLahir}
            onChange={(e) => setTanggalLahir(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Nomor HP</label>
          <input
            type="text"
            value={nomorHp}
            onChange={(e) => setNomorHp(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Status Keanggotaan</label>
          <select
            value={statusKeanggotaan.toString()}
            onChange={(e) => setStatusKeanggotaan(e.target.value === 'true')}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="true">Aktif</option>
            <option value="false">Tidak Aktif</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Foto Jemaat</label>
          {preview && (
            <div className="mb-2">
              <img
                src={preview}
                alt="Foto Jemaat"
                className="w-32 h-32 object-cover rounded"
              />
            </div>
          )}
          <input
            type="file"
            className="w-full px-4 py-2 border rounded"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Update Jemaat
        </button>
      </form>
    </div>
  );
};

export default EditJemaat;
