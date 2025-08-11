import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditRenungan = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [isi, setIsi] = useState('');
  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRenungan = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Silakan login terlebih dahulu.');
        return navigate('/login');
      }

      try {
        const response = await axios.get(`http://localhost:5000/api/renungan/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = response.data;
        setJudul(data.judul);
        setTanggal(new Date(data.tanggal).toISOString().split('T')[0]);
        setIsi(data.isi);
        setPreview(`http://localhost:5000/${data.img}`);
      } catch (error) {
        console.error('Error fetching renungan:', error);

        const status = error.response?.status;
        if (status === 401 || status === 403) {
          alert('Sesi login Anda sudah berakhir atau akses ditolak. Silakan login kembali.');
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          alert('Gagal memuat data renungan.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRenungan();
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
      formData.append('judul', judul);
      formData.append('tanggal', tanggal);
      formData.append('isi', isi);
      if (img) {
        formData.append('img', img);
      }

      await axios.put(`http://localhost:5000/api/renungan/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert('Renungan berhasil diupdate!');
      navigate('/renungan/list');
    } catch (error) {
      console.error('Error updating renungan:', error);
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        alert('Sesi login Anda sudah habis atau tidak diizinkan. Silakan login kembali.');
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        alert('Gagal mengupdate Renungan.');
      }
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Loading Data Renungan...</h2>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Edit Renungan</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Judul</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Tanggal</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Isi Renungan</label>
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            required
          ></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium">Gambar</label>
          {preview && (
            <div className="mb-2">
              <img
                src={preview}
                alt="Gambar Renungan"
                className="w-32 h-32 object-cover"
              />
            </div>
          )}
          <input
            type="file"
            className="w-full px-4 py-2 border rounded"
            onChange={handleImageChange}
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-yellow-500 text-white rounded">
          Update Renungan
        </button>
      </form>
    </div>
  );
};

export default EditRenungan;
