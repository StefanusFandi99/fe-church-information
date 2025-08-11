import { Link } from "react-router-dom";

export default function CardRenungan({ id, name, img, desc, tanggal }) {
  return (
    <div className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden w-full">
      {/* Gambar */}
      <div className="w-full h-48 sm:h-40 overflow-hidden">
        <img
          src={`http://localhost:5000${img}`}
          alt={name}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Konten */}
      <div className="p-4 flex flex-col flex-1">
        {/* Tanggal jika ada */}
        {tanggal && (
          <p className="text-xs text-gray-500 mb-1">{tanggal}</p>
        )}

        <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {name}
        </h2>

        <p className="text-sm text-gray-600 line-clamp-3 flex-1">{desc}</p>

        <div className="mt-4">
          <Link
            to={`/renungan/${id}`}
            className="inline-block w-full text-center bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-300"
          >
            Baca Selengkapnya
          </Link>
        </div>
      </div>
    </div>
  );
}
