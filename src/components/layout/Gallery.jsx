"use client";

import React from "react";
import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    title: "Luxury Suites",
    desc: "Elegant comfort and timeless design for your stay.",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80",
    title: "Fine Dining",
    desc: "Experience world-class cuisine crafted by top chefs.",
  },
  {
    src: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    title: "Poolside Relaxation",
    desc: "Unwind under the sun with serene views and calm waters.",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    title: "Private Lounge",
    desc: "A perfect spot to unwind in luxury and privacy.",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80",
    title: "Elegant Interiors",
    desc: "Refined spaces that blend modern design with comfort.",
  },
  {
    src: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    title: "Beachfront View",
    desc: "Wake up to breathtaking ocean views every morning.",
  },
];

const Gallery = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80')",
        }}
      ></div>

      <div className="relative max-w-[85%] mx-auto py-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h3 className="uppercase tracking-wide text-sm text-gray-500">
            Explore Our Space
          </h3>
          <h1 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight">
            A Visual Journey <br /> Through Our World
          </h1>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-700 ease-out"
              />

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <h3 className="text-white text-xl font-semibold mb-1">
                  {img.title}
                </h3>
                <p className="text-gray-200 text-sm">{img.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
