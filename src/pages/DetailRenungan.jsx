import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

const DetailRenungan = () => {
  const { id } = useParams();
  const [renungan, setRenungan] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const res = await api.get(`/renungan/${id}`); // endpoint detail renungan
        setRenungan(res.data);
      } catch (err) {
        console.error("Gagal mengambil renungan:", err);
        setError("Gagal mengambil data renungan.");
      }
    };
    fetchRenungan();
  }, [id]);

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  if (!renungan) {
    return <div className="text-center text-white mt-10">Loading...</div>;
  }

  // Format tanggal menjadi format Indonesia, contoh: 10 Agustus 2025
  const tanggalFormatted = new Date(renungan.tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-gray-100 min-h-screen font-serif">
      <Navbar />

      <section className="max-w-5xl mx-auto bg-white p-8 rounded-md shadow-md ">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2 text-center mt-20">
          {renungan.judul}
        </h1>
        <div className="text-center text-sm text-gray-600 mb-6">
          Ditulis oleh Admin | {tanggalFormatted}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {renungan.img && (
            <div className="md:col-span-1">
              <img
                src={`http://localhost:5000${renungan.img}`}
                alt={renungan.judul}
                className="w-full h-auto max-h-[400px] rounded-md object-cover"
              />
              <p className="text-xs text-center text-gray-500 mt-2">
                {renungan.judul}
              </p>
            </div>
          )}
          <div className="md:col-span-2 text-justify space-y-4 leading-relaxed whitespace-pre-line">
            <p className="indent-8">{renungan.isi}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DetailRenungan;
