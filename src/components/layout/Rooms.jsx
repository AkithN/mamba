"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Rooms = () => {
  const rooms = [
    {
      name: "Mamba Double Room",
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1600585154154-79b9dc0b13a6?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=500&q=80",
      ],
      desc: "Choose your setting with the beach beyond or overlooking the garden. Inspired by coastal motifs, the airy spaces bring together comfort and elegance.",
      points: [
        "56 – 60 sqm",
        "Balcony or terrace",
        "Rain shower and separate bathtub",
        "Double bed and AC",
      ],
      price: "From $43 / night",
    },
    {
      name: "Mamba Twin Room",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80",
      ],
      desc: "Designed for comfort with twin beds, calming interiors and modern amenities to make your stay peaceful and refreshing.",
      points: [
        "50 sqm",
        "Garden view",
        "Twin beds",
        "Modern bathroom amenities",
      ],
      price: "From $37 / night",
    },
    {
      name: "Mamba Family Room",
      img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1600585154154-79b9dc0b13a6?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=500&q=80",
      ],
      desc: "Spacious rooms ideal for families with multiple beds, WiFi and a perfect ocean breeze view.",
      points: ["65 sqm", "Ocean view", "Two double beds", "Complimentary WiFi"],
      price: "From $61 / night",
    },
  ];

  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const imageVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  const textVariants = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 30 },
  };

  const handleNextImage = () => {
    setMainImageIndex((prev) => (prev + 1) % selectedRoom.gallery.length);
  };

  const handlePrevImage = () => {
    setMainImageIndex(
      (prev) =>
        (prev - 1 + selectedRoom.gallery.length) % selectedRoom.gallery.length
    );
  };

  return (
    <section className="w-full bg-[#f9f5f3]">
      <div className="w-[85%] mx-auto py-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
          className="text-center mb-10"
        >
          <h3 className="uppercase tracking-wide text-sm text-gray-500">
            Rooms & Rates
          </h3>
          <h1 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight">
            Discover Comfort <br /> And Elegance In Every Stay
          </h1>
        </motion.div>

        {/* Room Tabs */}
        <div className="flex justify-center gap-6 mb-8 flex-wrap">
          {rooms.map((room, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedRoom(room);
                setMainImageIndex(0);
              }}
              className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                selectedRoom.name === room.name
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-white text-teal-700 border-gray-300 hover:bg-teal-50"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Selected Room Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-10 items-center"
        >
          {/* Image + Controls */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedRoom.gallery[mainImageIndex]}
                src={selectedRoom.gallery[mainImageIndex]}
                alt={selectedRoom.name}
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                variants={imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={handlePrevImage}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/70 hover:bg-white text-teal-700 p-2 rounded-full shadow-md"
            >
              <FaChevronLeft size={20} />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/70 hover:bg-white text-teal-700 p-2 rounded-full shadow-md"
            >
              <FaChevronRight size={20} />
            </button>
          </div>

          {/* Text Section */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRoom.name}
              variants={textVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold text-teal-800 mb-4">
                {selectedRoom.name}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-5">
                {selectedRoom.desc}
              </p>
              <ul className="space-y-2 text-gray-700 mb-5">
                {selectedRoom.points.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-teal-600 rounded-full"></span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-teal-700 font-semibold text-lg mb-4">
                {selectedRoom.price}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-teal-600 text-white px-6 py-3 rounded-full shadow hover:bg-teal-700 transition"
              >
                Book Now
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Rooms;
