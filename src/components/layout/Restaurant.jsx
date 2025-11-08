"use client";

import React from "react";
import { motion } from "framer-motion";

const Restaurant = () => {
  const fadeIn = (direction = "up", delay = 0) => ({
    hidden:
      direction === "up"
        ? { opacity: 0, y: 40 }
        : direction === "left"
        ? { opacity: 0, x: -40 }
        : { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, delay },
    },
  });

  return (
    <section className="bg-gradient-to-b from-teal-50 to-white py-20">
      <div className="w-[85%] mx-auto">
        {/* INTRO */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn("up", 0)}
          className="text-center mb-20"
        >
          <h3 className="uppercase tracking-wide text-sm text-gray-500">
            Mamba Restaurant & Bar
          </h3>
          <h1 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight">
            A Symphony <br /> of Taste & Tranquility
          </h1>
          {/* <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-relaxed">
            Experience dining that reflects the island’s warmth and rhythm.
            Every meal at Mamba is designed to connect culture, flavor, and
            comfort in one unforgettable journey by the sea.
          </p> */}
        </motion.div>

        {/* SECTION 1 — Coastal Dining */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-10 mb-20"
        >
          <motion.div
            variants={fadeIn("left", 0)}
            className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-lg"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80"
              alt="Coastal Dining"
              className="w-full h-[400px] object-cover rounded-3xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <motion.div
            variants={fadeIn("right", 0.3)}
            className="w-full md:w-1/2 text-left"
          >
            <h3 className="text-2xl font-semibold text-teal-800 mb-3">
              Oceanfront Dining, Redefined
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              Dine beside the gentle ocean breeze as you savor dishes inspired
              by Sri Lanka’s coastal heritage. Our chefs blend traditional
              recipes with modern flair, ensuring each meal feels both familiar
              and extraordinary.
            </p>
            <ul className="text-gray-700 space-y-2 mb-5">
              <li>🌊 Alfresco dining with panoramic ocean views</li>
              <li>🍤 Freshly caught seafood prepared daily</li>
              <li>🍹 Sunset cocktails and curated wine selections</li>
            </ul>
          </motion.div>
        </motion.div>

        {/* SECTION 2 — Cultural Flavours */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row-reverse items-center gap-10 mb-20"
        >
          <motion.div
            variants={fadeIn("right", 0)}
            className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-lg"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1617196034796-73d06c86d4ae?auto=format&fit=crop&w=1000&q=80"
              alt="Cultural Flavours"
              className="w-full h-[400px] object-cover rounded-3xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <motion.div
            variants={fadeIn("left", 0.3)}
            className="w-full md:w-1/2 text-left"
          >
            <h3 className="text-2xl font-semibold text-teal-800 mb-3">
              Cultural Flavours on Every Plate
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              Every dish at Mamba tells a story — one of heritage, spice, and
              craftsmanship. From fiery island curries to delicate fusion
              creations, we bring authenticity and artistry to the table.
            </p>
            <ul className="text-gray-700 space-y-2 mb-5">
              <li>🍛 Handcrafted Sri Lankan specialties</li>
              <li>🌿 Locally sourced organic produce</li>
              <li>🔥 Open-kitchen live cooking experience</li>
            </ul>
          </motion.div>
        </motion.div>

        {/* SECTION 3 — Culinary Experience */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-10"
        >
          <motion.div
            variants={fadeIn("left", 0)}
            className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-lg"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
              alt="Culinary Experience"
              className="w-full h-[400px] object-cover rounded-3xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <motion.div
            variants={fadeIn("right", 0.3)}
            className="w-full md:w-1/2 text-left"
          >
            <h3 className="text-2xl font-semibold text-teal-800 mb-3">
              The Mamba Culinary Experience
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              Whether it’s an intimate dinner, a beachside brunch, or a special
              celebration, our culinary team crafts experiences that delight
              every sense. Indulge in artistry, authenticity, and attention to
              every detail.
            </p>
            <ul className="text-gray-700 space-y-2 mb-5">
              <li>🥂 Private dining & special event menus</li>
              <li>🎶 Live acoustic music on select evenings</li>
              <li>🌺 Curated desserts and tropical delights</li>
            </ul>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-teal-600 text-white px-8 py-3 rounded-full shadow hover:bg-teal-700 transition"
            >
              Reserve Your Table
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Restaurant;
