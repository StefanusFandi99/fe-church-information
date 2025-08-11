import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Backdrop from "../components/elements/Backdrop";
import BurgerIcon from "../assets/BurgerIcon";
import LogoIcon from "../assets/Logo.png";

export default function TopNavbar() {
  const [y, setY] = useState(window.scrollY);
  const [sidebarOpen, toggleSidebar] = useState(false);
  const [loadingLink, setLoadingLink] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path, linkName) => {
    setLoadingLink(linkName);
    setTimeout(() => {
      navigate(path);
      setLoadingLink(null);
    }, 800);
  };

  const isScrolled = y > 100;

  return (
    <>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      {sidebarOpen && <Backdrop toggleSidebar={toggleSidebar} />}

      <nav
        className={`w-full fixed top-0 left-0 z-[999] transition-all duration-300 ${isScrolled ? "darkBg text-white" : "bg-white text-black"
          }`}
        style={isScrolled ? { height: "60px" } : { height: "80px" }}
      >
        <div className="container mx-auto flex justify-between m-2 items-center h-full">
          {/* Logo */}
          <ScrollLink
            className="flex items-center cursor-pointer"
            to="home"
            smooth={true}
          >
            <img src={LogoIcon} alt="Logo GSPDI" className="h-10" />

            <h1
              className={`ml-6 text-lg font-extrabold ${isScrolled ? "text-white" : "text-black"
                }`}
            >
              GSPDI Filadelfia Suro
            </h1>
          </ScrollLink>

          {/* Burger Icon */}
          <button
            className="outline-none border-0 bg-transparent h-full px-4 block md:hidden"
            onClick={() => toggleSidebar(!sidebarOpen)}
          >
            <BurgerIcon color={isScrolled ? "#fff" : "#000"} />
          </button>

          {/* Menu Items */}

          <ul className="hidden md:flex items-center h-full gap-x-8">
            {[
              { path: "/", key: "home", label: "Home" },
              { path: "/Sejarah", key: "about", label: "About" },
              { path: "/Renungan", key: "renungan", label: "Renungan" },
              { path: "/Jadwal Ibadah", key: "jadwal", label: "Jadwal Ibadah" },
              { path: "/Kontak", key: "contact", label: "Contact" },
            ].map(({ path, key, label }) => (
              <li
                key={key}
                className={`px-4 py-2 font-semibold cursor-pointer rounded transition-colors duration-200
        ${loadingLink === key
                    ? "animate-pulse bg-gray-200 text-transparent"
                    : isScrolled
                      ? "text-white"
                      : "text-black"
                  }`}
                onClick={() => handleNavigate(path, key)}
              >
                {loadingLink === key ? " " : label}
              </li>
            ))}
          </ul>

        </div>
      </nav>
    </>
  );
}
