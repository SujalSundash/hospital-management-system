import { useEffect, useRef, useState } from "react";
import {
  FaFacebook,
  FaInstagramSquare,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { HiMenu, HiOutlineZoomIn, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import image from "../../assets/image.png";
import { MainNavLinks, NavLinks, type NavItem } from "../Navlinks";
import { IoPersonCircleSharp } from "react-icons/io5";
import Login from "../Login/Login";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const zoomRef = useRef<HTMLDivElement>(null);
  const lastScroll = useRef(0);
  const [search, setSearch] = useState("");
  const [openDropdowns, setOpenDropdowns] = useState<Record<number, boolean>>({});

  const toggleDropdown = (id: number) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsScrolled(currentScroll > 10);
      if (window.innerWidth < 768) {
        setShowNavbar(currentScroll < lastScroll.current || currentScroll < 50);
      } else {
        setShowNavbar(true);
      }
      lastScroll.current = currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (zoomRef.current && !zoomRef.current.contains(e.target as Node)) {
        setIsZoomed(false);
      }
    };
    if (isZoomed) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isZoomed]);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "shadow-md bg-[#4575bd]" : ""
        } ${showNavbar ? "translate-y-0" : "-translate-y-full md:translate-y-0"}`}
      >
        <div
          className={`hidden md:flex text-white text-sm py-2 transition-all duration-300 ${
            isScrolled ? "opacity-0 h-0 overflow-hidden" : "bg-white/10"
          }`}
        >
          <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center">
            <div className="flex flex-wrap gap-4">
              {NavLinks.map((item) => (
                <a key={item.id} href={item.link} className="hover:underline">
                  {item.name}
                </a>
              ))}
            </div>
            <div className="flex gap-3 text-lg">
              <FaFacebook />
              <FaTwitter />
              <FaInstagramSquare />
              <FaYoutube />
              <IoPersonCircleSharp onClick={Login}  />

            </div>
          </div>
        </div>

        <div className="bg-white/10 py-3">
          <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center">
            <a href="/">
              <img
                src={image}
                alt="Logo"
                className={`h-10 transition-all ${isScrolled ? "h-8" : ""}`}
              />
            </a>

            <nav className="hidden md:flex items-center gap-6 text-white font-semibold">
              {MainNavLinks.map((item: NavItem) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.1 }}
                  className="relative group"
                >
                  <a
                    href={item.link}
                    className="relative inline-block py-2 px-2 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 group-hover:after:w-full"
                  >
                    {item.name}
                  </a>

                  {item.megaMenu && (
                    <div className="absolute right-0 bg-white text-black shadow-xl rounded-md w-[90vw] max-w-[900px] p-6 hidden group-hover:grid grid-cols-2 sm:grid-cols-4 gap-6 z-50">
                      {item.megaMenu.map((column, colIndex) => (
                        <div key={colIndex}>
                          <h4 className="font-bold mb-2 text-gray-700">{column.heading}</h4>
                          <ul className="space-y-2">
                            {column.links.map((link, i) => (
                              <li key={i}>
                                <a
                                  href={link.link}
                                  className="text-sm text-gray-600 hover:text-blue-600 transition"
                                >
                                  {link.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.dropdown && (
                    <ul className="absolute hidden group-hover:flex flex-col bg-white text-gray-800 rounded-md shadow-md py-3 w-56 z-50 transition-all duration-300">
                      {item.dropdown.map((subItem, subIndex) => (
                        <li
                          key={subIndex}
                          className="px-5 py-2 text-sm hover:bg-gray-100 hover:pl-6 transition-all duration-200 ease-in-out whitespace-nowrap"
                        >
                          <a href={subItem.link} className="block w-full">
                            {subItem.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}

              <motion.div
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-10 h-10 hover:bg-white/30 border border-white rounded cursor-pointer"
                onClick={() => setIsZoomed(true)}
              >
                <HiOutlineZoomIn className="text-white" />
              </motion.div>
            </nav>

            <div className="md:hidden flex items-center gap-3">
              <HiOutlineZoomIn
                className="text-[#4575bd] cursor-pointer"
                onClick={() => setIsZoomed(true)}
              />
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-[#2c469d]"
              >
                {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden bg-blue-50 px-4 py-3 text-[#2c469d]">
              {MainNavLinks.map((item) => {
                const hasChildren = item.dropdown && item.dropdown.length > 0;
                const isOpen = openDropdowns[item.id] || false;

                return (
                  <div key={item.id}>
                    <div
                      className="flex justify-between items-center py-2 font-medium hover:bg-blue-100 rounded cursor-pointer"
                      onClick={() =>
                        hasChildren ? toggleDropdown(item.id) : setMenuOpen(false)
                      }
                    >
                      <a href={item.link} className="block w-full">
                        {item.name}
                      </a>
                      {hasChildren && (
                        <span className="text-lg">{isOpen ? "−" : "+"}</span>
                      )}
                    </div>

                    {hasChildren && isOpen && item.dropdown && (
                      <div className="pl-4 transition-all duration-300 ease-in-out">
                        {item.dropdown.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.link}
                            onClick={() => setMenuOpen(false)}
                            className="block py-1 text-sm hover:bg-blue-100 rounded"
                          >
                            └ {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <AnimatePresence>
        {isZoomed && (
          <motion.div
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={zoomRef}
              className="relative p-6 bg-white/200 rounded-xl shadow-lg max-w-7xl w-full h-screen mx-4 text-black"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="absolute top-4 right-4 text-white text-2xl"
                onClick={() => setIsZoomed(false)}
              >
                <HiX />
              </button>
              <h2 className="text-2xl font-bold mb-4 text-white">Search</h2>
              <input
                type="text"
                placeholder="Search something..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border border-white text-white bg-transparent rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
