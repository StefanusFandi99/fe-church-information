import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import SidebarSekretaris from '../components/SidebarSekretaris'; // pastikan path ini sesuai

// =======================
// LIST JADWAL IBADAH
// =======================
const ListJadwalIbadah = () => {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/jadwal', {
          headers: { Authorization: `Bearer ${token}` }
        });

        let data = [];
        if (response.data.jadwal) {
          data = response.data.jadwal;
        } else if (Array.isArray(response.data)) {
          data = response.data;
        } else if (response.data.data) {
          data = response.data.data;
        }
        setJadwal(data);
      } catch (error) {
        console.error('Error fetching jadwal:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJadwal();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/jadwal/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJadwal(prev => prev.filter(item => item.id !== id));
      alert('Jadwal Ibadah berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting jadwal:', error);
      alert('Gagal menghapus Jadwal Ibadah.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">List Jadwal Ibadah</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-white text-black border rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">No</th>
                  <th className="p-3">Judul</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Deskripsi</th>
                  <th className="p-3">Gambar</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {jadwal.length > 0 ? (
                  jadwal.map((item, index) => (
                    <tr key={item.id} className="border-t">
                      <td className="p-3 text-center">{index + 1}</td>
                      <td className="p-3">{item.judul}</td>
                      <td className="p-3">{new Date(item.tanggal).toLocaleDateString()}</td>
                      <td className="p-3">{item.deskripsi}</td>
                      <td className="p-3 text-center">
                        {item.image ? (
                          <img
                            src={`http://localhost:5000/${item.image}`}
                            alt="Gambar Jadwal"
                            className="w-20 h-20 object-cover mx-auto"
                          />
                        ) : (
                          'No Image'
                        )}
                      </td>
                      <td className="flex flex-col justify-center space-y-2 ml-4 p-3">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded"
                        >
                          Hapus
                        </button>
                        <button
                          onClick={() => navigate(`/jadwal/edit/${item.id}`)}
                          className="px-3 mx-1 py- bg-blue-500 text-white rounded"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-4 text-center">
                      Tidak ada jadwal ibadah
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// =======================
// EDIT JADWAL
// =======================
const EditJadwal = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5000/api/jadwal/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = response.data;
        setJudul(data.judul);
        setTanggal(new Date(data.tanggal).toISOString().substring(0, 10));
        setDeskripsi(data.deskripsi);
        setPreview(data.image);
      } catch (error) {
        console.error('Error fetching jadwal:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJadwal();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Token tidak ditemukan, silakan login kembali.');
        return;
      }

      const formData = new FormData();
      formData.append('judul', judul);
      formData.append('tanggal', tanggal);
      formData.append('deskripsi', deskripsi);
      if (image) {
        formData.append('image', image);
      }

      await axios.put(`http://localhost:5000/api/jadwal/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Jadwal Ibadah berhasil diupdate!');
      navigate('/jadwal/list');
    } catch (error) {
      console.error('Error updating jadwal:', error.response ? error.response.data : error.message);
      alert('Gagal mengupdate Jadwal Ibadah.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="w-4/5 p-8">
        {loading ? (
          <h2 className="text-2xl font-bold mb-4">Loading Data Jadwal...</h2>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">Edit Jadwal Ibadah</h2>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg text-black">
              <div>
                <label className="block text-sm font-semibold mb-1">Judul</label>
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Tanggal</label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Deskripsi</label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Gambar</label>
                {preview && (
                  <div className="mb-2">
                    <img
                      src={preview.startsWith('http') ? preview : `http://localhost:5000/${preview}`}
                      alt="Current"
                      className="w-32 h-32 object-cover"
                    />
                  </div>
                )}
                <input
                  type="file"
                  className="w-full px-4 py-2 border rounded"
                  onChange={(e) => {
                    if (e.target.files.length > 0) {
                      setImage(e.target.files[0]);
                      setPreview(URL.createObjectURL(e.target.files[0]));
                    }
                  }}
                />
              </div>
              <button type="submit" className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                Update Jadwal
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ListJadwalIbadah;
export { EditJadwal };
