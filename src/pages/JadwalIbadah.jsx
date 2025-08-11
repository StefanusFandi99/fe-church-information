import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardJadwal from "../components/CardJadwal";
import { useEffect, useState } from "react";
import api from "../api";

const JadwalIbadah = () => {
  const [jadwalList, setJadwalList] = useState([]);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const res = await api.get("/jadwal");
        setJadwalList(res.data);
      } catch (error) {
        console.error("Gagal mengambil jadwal ibadah:", error);
      }
    };
    fetchJadwal();
  }, []);

  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <Navbar />
      <section className="py-10 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold pt-10 mt-10 mb-5 text-center text-yellow-600">
          Jadwal Ibadah STTII Purwokerto
        </h1>

        {jadwalList.length === 0 ? (
          <p className="text-center text-gray-600">Belum ada jadwal ibadah tersedia.</p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {jadwalList.map(({ id, judul, tanggal, deskripsi, image }) => (
              <CardJadwal
                key={id}
                id={id}
                judul={`${judul} - ${formatTanggal(tanggal)}`}
                image={image || "/default-image.jpg"}
                deskripsi={deskripsi.length > 100 ? deskripsi.slice(0, 100) + "..." : deskripsi}
              />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </>
  );
};

export default JadwalIbadah;
