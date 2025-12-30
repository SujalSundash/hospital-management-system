import { AiOutlineGlobal } from "react-icons/ai";
import { CiLocationOn } from "react-icons/ci";
import {
  FaMobileAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { useEffect, useState } from "react";
import  ContactForm  from "../ContactForm/ContactForm";

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const toggleTop = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleTop);
    return () => window.removeEventListener("scroll", toggleTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#111] text-gray-300 font-light">
      <div className="border-t-2 border-cyan-500 w-full"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h2 className="text-white text-xl font-semibold mb-2">
            Contact Information
          </h2>
          <div className="h-[2px] w-12 bg-cyan-400 mb-4" />

          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-start">
              <CiLocationOn className="mt-1 text-cyan-400" />
              <span>
                227 Marion street <br /> New York, USA
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <AiOutlineGlobal className="text-cyan-400" />
              <a href="#" className="hover:text-white transition">
                medical-clinic.cmsmasters.net
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <FiMail className="text-cyan-400" />
              <a
                href="mailto:medical-clinic@mail.com"
                className="hover:text-white transition"
              >
                medical-clinic@mail.com
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <FaMobileAlt className="text-cyan-400" />
              1-888-333-444-222
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-white text-xl font-semibold mb-2">Doctors</h2>
          <div className="h-[2px] w-12 bg-cyan-400 mb-4" />

          <ul className="space-y-3 text-sm">
            {[
              "Dr. Nick Sims",
              "Dr. Michael Linden",
              "Dr. Max Turner",
              "Dr. Amy Adams",
              "Dr. Julia Jameson",
            ].map((doc, idx) => (
              <li
                key={idx}
                className="hover:text-white text-gray-400 border-b border-gray-700 pb-1 transition"
              >
                <a href="#">{doc}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-white text-xl font-semibold mb-2">Services</h2>
          <div className="h-[2px] w-12 bg-cyan-400 mb-4" />

          <ul className="space-y-3 text-sm">
            {[
              "Outpatient Surgery",
              "Cardiac Clinic",
              "Ophthalmology Clinic",
              "Gynaecological Clinic",
              "Outpatient Rehabilitation",
            ].map((srv, idx) => (
              <li
                key={idx}
                className="hover:text-white text-gray-400 border-b border-gray-700 pb-1 transition"
              >
                <a href="#">{srv}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-white text-xl font-semibold mb-2">Contact Us</h2>
          <div className="h-[2px] w-12 bg-cyan-400 mb-4" />

          {/* <form className="space-y-4 text-sm">
            <input
              type="name"
              placeholder="Name"
              className="w-full bg-[#222] p-2 border border-gray-700 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-[#222] p-2 border border-gray-700 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <textarea
              rows={3}
              placeholder="Message"
              className="w-full bg-[#222] p-2 border border-gray-700 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-sm transition"
            >
              Submit
            </button>
          </form> */}
          <ContactForm/>

          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-cyan-400 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 text-sm text-gray-400 flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 py-4">
        <p>
          <span className="text-white">Privacy Policy</span> / This is a sample
          website - cmsmasters © 2025 / All Rights Reserved
        </p>
        <div className="mt-2 lg:mt-0">
          <a href="#" className="hover:text-white px-2">
            About the company
          </a>
          |
          <a href="#" className="hover:text-white px-2">
            Contact us
          </a>
        </div>
      </div>

      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-10 h-14 w-14 right-6 bg-cyan-500 text-white p-3 shadow-md hover:bg-cyan-600 transition flex items-center justify-center"
        >
          <FaArrowUp className="flex items-center justify-center size-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
