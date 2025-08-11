import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardRenungan from "../components/CardRenungan";
import { useEffect, useState } from "react";
import api from "../api";

const SkeletonCard = () => (
  <div className="w-64 h-64 rounded-lg bg-gray-200 animate-pulse" />
);

const Renungan = () => {
  const [renunganList, setRenunganList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const res = await api.get("/renungan");
        const dataWithFormattedDate = res.data.map((item) => ({
          ...item,
          tanggalFormatted: new Date(item.tanggal).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        }));
        setRenunganList(dataWithFormattedDate);
      } catch (error) {
        console.error("Gagal mengambil renungan:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRenungan();
  }, []);

  return (
    <>
      <Navbar />
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-10 text-black">
          Renungan STTII Purwokerto
        </h1>

        {loading ? (
          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
            {Array.from({ length: 8 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : renunganList.length === 0 ? (
          <p className="text-gray-600">Belum ada renungan tersedia.</p>
        ) : (
          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
            {renunganList.map(({ id, judul, img, isi, tanggalFormatted }) => (
              <CardRenungan
                key={id}
                id={id}
                name={judul}
                img={img}
                desc={isi.length > 100 ? isi.slice(0, 100) + "..." : isi}
                tanggal={tanggalFormatted}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Renungan;
