import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
// import { Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/images/logoWhite.png";
import logo1 from "../../assets/images/LogoColored.png";

const navLinks = [
  { name: "THE RESORT", path: "/" },
  { name: "ROOMS", path: "/rooms" },
  { name: "DINING", path: "/dining" },
  { name: "LEISURE", path: "/leisure" },
  { name: "FESTIVE CELEBRATIONS", path: "/festive-celebrations" },
  { name: "GALLERY", path: "/gallery" },
  { name: "CONTACT", path: "/contact-us" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 font-serif ${
        scrolled ? "bg-white text-black shadow-md" : "bg-transparent text-white"
      } backdrop-blur-lg transition-all duration-500`}
    >
      <div className="w-[80%] mx-auto py-4">
        <div className="flex items-center justify-between gap-8">
          {/* LEFT - LOGO */}
          <Link to="/" className="flex-shrink-0">
            <img
              src={scrolled ? logo1 : logo}
              alt="Logo"
              className="h-16 sm:h-28 object-contain transition duration-500"
            />
          </Link>

          {/* CENTER - NAV ITEMS */}
          <nav className="hidden lg:flex gap-8 font-medium tracking-wide items-center">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                className={`cursor-pointer px-2 rounded transition whitespace-nowrap ${
                  scrolled ? "hover:text-sky-600" : "hover:text-sky-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* RIGHT - CONTACT & BUTTONS */}
          <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
            {/* Contact Info */}
            {/* <div className="flex flex-col gap-1 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="tracking-wide">(+94) 77 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="tracking-wide">info@resort.com</span>
              </div>
            </div> */}

            {/* Divider */}
            <div
              className={`h-10 w-px ${
                scrolled ? "bg-gray-300" : "bg-white bg-opacity-30"
              }`}
            ></div>

            {/* Buttons */}
            <div className="flex gap-3">
              {/* Login Button */}
              {/* <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className={`flex items-center gap-2 border rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    scrolled
                      ? "border-black text-black hover:bg-black hover:text-white"
                      : "border-white text-white hover:bg-white hover:text-black"
                  }`}
                >
                  <FaUser /> LOGIN
                </motion.button>
              </Link> */}

              {/* Book Now CTA */}
              <Link to="/booking">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="bg-teal-600 text-white rounded-full px-5 py-2 text-xs font-bold shadow-md transition-all duration-300"
                >
                  BOOK NOW
                </motion.button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden text-2xl">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 MOBILE NAV */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white text-black w-full px-6 pt-4 pb-6 shadow-lg"
          >
            {/* Contact Info Mobile */}
            {/* <div className="mb-6 pb-4 border-b border-gray-200">
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(+94) 77 123 4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>info@resort.com</span>
                </div>
              </div>
            </div> */}

            {/* Nav Links Mobile */}
            <ul className="space-y-4 text-base font-medium mb-6">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} onClick={() => setMobileMenuOpen(false)}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Buttons Mobile */}
            <div className="flex flex-col gap-3">
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                {/* <button className="w-full flex items-center justify-center gap-2 border border-black text-black rounded-full px-4 py-2 text-sm font-semibold">
                  <FaUser /> LOGIN
                </button> */}
              </Link>
              <Link to="/booking" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-teal-600 text-white rounded-full px-5 py-2 text-sm font-bold shadow-md">
                  BOOK NOW
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
