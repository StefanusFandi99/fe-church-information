import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

const DetailJadwal = () => {
  const { id } = useParams();
  const [jadwal, setJadwal] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const res = await api.get(`/jadwal/${id}`);
        setJadwal(res.data);
      } catch (err) {
        console.error("Gagal mengambil jadwal:", err);
        setError("Gagal mengambil data jadwal.");
      }
    };
    fetchJadwal();
  }, [id]);

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  if (!jadwal) {
    return <div className="text-center text-gray-700 mt-10">Loading...</div>;
  }

  // Format tanggal (contoh: 10 Agustus 2025)
  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen font-serif">
      <Navbar />
      <br />

      <section className="max-w-5xl mx-auto bg-white p-8 mb-10 rounded-md shadow-md">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2 text-center">
          {jadwal.judul}
        </h1>
        <div className="text-center text-sm text-gray-600 mb-6">
          Tanggal: {formatTanggal(jadwal.tanggal)}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {jadwal.image ? (
            <div className="md:col-span-1">
              <img
                src={`http://localhost:5000${jadwal.image}`}
                alt={jadwal.judul}
                className="w-full h-auto max-h-[400px] rounded-md object-cover"
              />
            </div>
          ) : null}
          <div className="md:col-span-2 text-justify space-y-4 leading-relaxed">
            <p className="indent-8">{jadwal.deskripsi}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DetailJadwal;
