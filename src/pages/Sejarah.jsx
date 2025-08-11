import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import img1 from "../assets/stti-1.jpeg";

const Sejarah = () => {
  return (
    <div className="bg-blue-950 min-h-screen">
      <Navbar />

      {/* Judul halaman */}
      <header className="text-center text-white py-10">
        <h1 className="text-4xl font-bold">Sejarah STTII Purwokerto</h1>
      </header>

      <section className="bg-white text-blue-950 px-6 py-8 rounded-xl shadow-md max-w-6xl mx-auto my-10">
        {/* Bagian atas: gambar di kanan, teks pembuka di kiri */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 items-start">
          {/* Teks pembuka */}
          <div className="md:col-span-2 text-justify leading-relaxed">
            <p className="indent-10 mb-4">
              Berdirinya Sekolah Tinggi Teologi Injili Indonesia Purwokerto tidak lepas dari Visi dan Misi yang telah Tuhan berikan kepada hamba-Nya Pdt. Dr. Chris Marantika, D.D. yang dikenal dengan visi 1.1.1. STTII Purwokerto merupakan Perguruan Tinggi Teologi Injili (Alkitabiah) yang bersifat Interdenominasi yang pertama di Purwokerto, Jawa Tengah.
            </p>
            <p className="indent-10 mb-4">
              Saat ini di Purwokerto sendiri telah berdiri tiga kampus pendidikan teologi. Hal ini menunjukan gairah pelayanan rohani di Purwokerto mengalami peningkatan. Adalah sebuah team yang terdiri dari bapak Pdt. Dr. Imanuel Sukardi, M.Th, bapak Pdt. Maresa Supaeran, M.Mis dan bapak Pdt. Suko Raharjo, M.Div. yang telah diutus oleh Pdt. Dr. Chris Marantika, D.D. untuk merintis STII (Seminari Theologia Injili Indonesia) di Purwokerto.
            </p>
            <p className="indent-10">
              Dengan keyakinan hidup oleh iman, mereka datang ke Purwokerto untuk memulai perintisan STII pada tahun 1985. Oleh karena anugerah Tuhan, gereja-gereja di Purwokerto menyambut dengan baik untuk berdirinya STII ini, hal ini terlihat dari animo beberapa gembala sidang yang ikut belajar (sebagai mahasiswa angkatan pertama) di STII Purwokerto.
            </p>
          </div>

          {/* Gambar */}
          <div className="md:col-start-3 row-start-1 row-end-2">
            <img
              src={img1}
              alt="STTII History"
              className="w-full h-auto max-h-96 rounded-xl object-cover shadow-lg"
            />
            <p className="text-sm text-center text-gray-600 mt-2">
              STTII Purwokerto – Sejarah dan Perkembangannya
            </p>
          </div>
        </div>

        {/* Teks utama dua kolom */}
        <div className="columns-1 md:columns-2 gap-8 text-justify leading-relaxed space-y-6">
          <p>
            STII Purwokerto dirintis dan dimulai pada tahun 1985 dengan jumlah mahasiswa kelas perdana 22 mahasiswa, namun peresmian STII Purwokerto sendiri dilakukan pada tanggal 14 Februari 1986. STII diresmikan oleh Pdt. Dr. Chris Marantika, D.D masih dalam program pendidikan Diploma Dua (D2) dengan struktur saat itu: Direktur bapak Imanuel Sukardi, S.Th., Pembantu Direktur I bapak Soko Raharjo, S.Th dan Pembantu Direktur II bapak Maresa Supaeran, B.Th. dan kampus pertama terletak di Jl. Pramuka no. 88 Purwokerto.
          </p>
          <p>
            Puji Tuhan, dalam perjalanan yang panjang seiring dengan peningkatan program studi menjadi S1 Teologi maka pada tahun 1990 bentuk dan nama lembaga ini berubah menjadi Sekolah Tinggi Teologi Injili Indonesia (STTII). Bapak Sunardi Herianto, M.Th menjabat ketua menggantikan bapak Pdt. Imanuel Sukardi, M.Th. bapak Sunardi memimpin STTII Purwokerto hingga 2004.
          </p>
          <p>
            Oleh karena permintaan gereja dan sinode agar bapak Sunardi lebih fokus ke penggembalaan, maka beliau mengundurkan diri dari STTII Purwokerto pada tahun 2004. Oleh keputusan Yayasan Iman Indonesia, selanjutnya kepemimpinan STTII Purwokerto dilanjutkan oleh bapak Pdt. Dr. Esron Harianja, M.Th. hingga tahun 2020.
          </p>
          <p>
            Saat ini STTII Purwokerto dipimpin oleh Dr. Pangeran Manurung, M.Th. STTII Purwokerto menerapkan pola kehidupan asrama, kecuali mahasiswa yang berkeluarga, STTII Purwokerto menyediakan asrama bagi mahasiswa putra dan putri sehingga semua mahasiswa harus tinggal di asrama. Dengan menempati lahan yang luas membuat lingkungan STTII Purwokerto sangat asri dan cocok menjadi lingkungan belajar. Dan Puji Tuhan pada bulan Juli 2019, Program studi teologi di STTII Purwokerto telah direakreditasi dari BAN-PT.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sejarah;
