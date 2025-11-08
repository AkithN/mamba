import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import img1 from "../../assets/images/img1.jpg";
import img2 from "../../assets/images/img2.jpg";
import img3 from "../../assets/images/img3.jpg";
import img4 from "../../assets/images/img4.jpg";
import img5 from "../../assets/images/img5.jpg";
import img6 from "../../assets/images/img6.jpg";

const slides = [
  {
    src: img1,
    title: "Luxury Redefined",
    subtitle: "Experience world-class comfort and elegance.",
  },
  {
    src: img2,
    title: "Breathtaking Views",
    subtitle: "Wake up to nature’s beauty every morning.",
  },
  {
    src: img3,
    title: "Gourmet Dining",
    subtitle: "Indulge in flavors crafted by master chefs.",
  },
  {
    src: img4,
    title: "Unforgettable Moments",
    subtitle: "Create memories that last a lifetime.",
  },
  {
    src: img5,
    title: "Relax & Rejuvenate",
    subtitle: "Discover serenity at our luxury spa.",
  },
  {
    src: img6,
    title: "Your Dream Escape",
    subtitle: "Book your perfect holiday getaway today.",
  },
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[100vh] flex justify-center items-center overflow-hidden bg-black">
      {/* Background Wrapper */}
      <div className="absolute inset-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={slides[index].src}
            initial={{ x: "100%", opacity: 0.5, scale: 1.1 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: "-100%", opacity: 0.5, scale: 1.05 }}
            transition={{
              duration: 1.2,
              ease: [0.65, 0, 0.35, 1],
            }}
            className="absolute inset-0 will-change-transform"
          >
            <motion.img
              src={slides[index].src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Card */}
      <motion.div
        key={slides[index].title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 w-[40%] h-[60%] text-center"
      >
        <motion.img
          key={slides[index].src + "-inner"}
          src={slides[index].src}
          alt={slides[index].title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl w-full h-80 object-cover mb-6 shadow-lg"
        />
        <motion.h2
          key={slides[index].title + "-title"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          {slides[index].title}
        </motion.h2>
        <motion.p
          key={slides[index].subtitle + "-subtitle"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-gray-700 mb-6"
        >
          {slides[index].subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex justify-center gap-4"
        >
          <Link to="/booking">
            <button className="bg-teal-600 text-white font-semibold px-6 py-3 rounded-full transition transform hover:scale-105 hover:shadow-lg">
              BOOK NOW
            </button>
          </Link>
          <Link to="/resort">
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold px-6 py-3 rounded-full transition transform hover:scale-105 hover:shadow-lg">
              EXPLORE
            </button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 flex gap-3 z-10">
        {slides.map((_, i) => (
          <motion.button
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              i === index
                ? "bg-teal-600 scale-125"
                : "bg-gray-400 hover:bg-teal-900"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
