"use client";

import React from "react";
import { motion } from "framer-motion";
// import { FaMapMarkerAlt } from "react-icons/fa";

const Location = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section className="w-full bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-[85%] mx-auto py-20 text-center">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h3 className="uppercase tracking-wide text-sm text-gray-500">
            Location
          </h3>
          <h1 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight">
            {/* Find Us In The Heart Of Paradise — <br /> Steps Away From The Beach */}
            Find Us In The Heart Of <br /> Paradise Steps Away From The Beach
          </h1>
        </motion.div>

        {/* Map Card Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white rounded-2xl overflow-hidden"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            {/* <p className="text-gray-700 text-lg mb-6 flex items-center gap-2">
              <FaMapMarkerAlt className="text-teal-600" />
              Mamba, Goyambokka, Tangalle, 82200, Sri Lanka
            </p> */}

            {/* Larger Map */}
            <motion.div className="w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-md">
              <iframe
                className="w-full h-full rounded-2xl border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.718887933362!2d80.777829!3d6.0112971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae14b6820053157%3A0xca5c3ba5c6447a2!2sMamba!5e0!3m2!1sen!2slk!4v1729543200000!5m2!1sen!2slk"
                title="Mamba Hotel Location Map"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            {/* Get Directions Button */}
            <motion.a
              href="https://www.google.com/maps/place/Mamba/@6.0112971,80.777829,17z/data=!4m20!1m10!3m9!1s0x3ae14b6820053157:0xca5c3ba5c6447a2!2sMamba!5m2!4m1!1i2!8m2!3d6.0112971!4d80.7804039!16s%2Fg%2F11vrjw_l7g!3m8!1s0x3ae14b6820053157:0xca5c3ba5c6447a2!5m2!4m1!1i2!8m2!3d6.0112971!4d80.7804039!16s%2Fg%2F11vrjw_l7g?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="mt-8 inline-block bg-teal-600 text-white px-8 py-4 rounded-full shadow-md hover:bg-teal-700 transition duration-300 text-lg"
            >
              Get Directions
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
