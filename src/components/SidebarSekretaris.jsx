import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';

const SidebarSekretaris = () => {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState({
    jadwalIbadah: false,
    renungan: false,
    dataJemaat: false,
  });

  const toggleDropdown = (menu) => {
    setDropdown((prevState) => ({
      ...prevState,
      [menu]: !prevState[menu],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="w-64 bg-yellow-500  p-6 flex flex-col justify-between font-poppins shadow-md">
      <div>
        <h1 className="text-xl font-bold text-white mb-8 tracking-wide">
          <Link to="/sekretaris/dashboard">Dashboard Sekretaris</Link>
        </h1>
        <nav className="space-y-4">
          {/* Jadwal Ibadah */}
          <div>
            <button
              onClick={() => toggleDropdown('jadwalIbadah')}
              className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
            >
              Jadwal Ibadah
              {dropdown.jadwalIbadah ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {dropdown.jadwalIbadah && (
              <div className="ml-3 mt-2 space-y-2 text-sm text-white transition-all">
                <Link to="/jadwal/tambah" className="block hover:text-gray-800">Tambah Jadwal</Link>
                <Link to="/jadwal/list" className="block hover:text-gray-800">List Jadwal</Link>
              </div>
            )}
          </div>

          {/* Renungan */}
          <div>
            <button
              onClick={() => toggleDropdown('renungan')}
              className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
            >
              Renungan
              {dropdown.renungan ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {dropdown.renungan && (
              <div className="ml-3 mt-2 space-y-2 text-sm text-white">
                <Link to="/renungan/tambah" className="block hover:text-gray-800">Tambah Renungan</Link>
                <Link to="/renungan/list" className="block hover:text-gray-800">List Renungan</Link>
              </div>
            )}
          </div>

          {/* Data Jemaat */}
          <div>
            <button
              onClick={() => toggleDropdown('dataJemaat')}
              className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
            >
              Data Jemaat
              {dropdown.dataJemaat ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {dropdown.dataJemaat && (
              <div className="ml-3 mt-2 space-y-2 text-sm text-white">
                <Link to="/jemaat/tambah" className="block hover:text-gray-800">Tambah Data</Link>
                <Link to="/jemaat/list" className="block hover:text-gray-800">List Data</Link>
              </div>
            )}
          </div>
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="text-white font-medium hover:text-gray-800 transition duration-150 mt-6"
      >
        Logout
      </button>
    </div>
  );
};

export default SidebarSekretaris;
