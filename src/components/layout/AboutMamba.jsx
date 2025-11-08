"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaUmbrellaBeach,
  FaLeaf,
  FaParking,
  FaMusic,
  FaSpa,
  FaSwimmer,
  FaUtensils,
  FaHiking,
} from "react-icons/fa";
import image1 from "../../assets/images/home1.jpg";
import image2 from "../../assets/images/home2.jpg";
import image3 from "../../assets/images/home3.jpg";
import image4 from "../../assets/images/home4.jpg";

const About = () => {
  const imageVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  const featureItems = [
    {
      icon: <FaSpa className="text-3xl text-teal-600" />,
      title: "Spa & Wellness",
      text: "Rejuvenate with traditional therapies, ocean-view massages, and sunset yoga sessions.",
    },
    {
      icon: <FaSwimmer className="text-3xl text-teal-600" />,
      title: "Infinity Pool",
      text: "Unwind in our luxury pool overlooking the Indian Ocean, perfect for sunset swims.",
    },
    {
      icon: <FaUtensils className="text-3xl text-teal-600" />,
      title: "Fine Dining",
      text: "Taste local and international cuisines crafted with the freshest coastal ingredients.",
    },
    {
      icon: <FaHiking className="text-3xl text-teal-600" />,
      title: "Island Adventures",
      text: "Explore nature trails, hidden beaches, and cultural excursions with expert guides.",
    },
  ];

  const loveItems = [
    {
      icon: <FaUmbrellaBeach className="text-3xl text-teal-600" />,
      title: "Beachfront Access",
    },
    {
      icon: <FaLeaf className="text-3xl text-teal-600" />,
      title: "Lush Gardens",
    },
    {
      icon: <FaParking className="text-3xl text-teal-600" />,
      title: "Free Parking",
    },
    {
      icon: <FaMusic className="text-3xl text-teal-600" />,
      title: "Live Entertainment",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-teal-50 to-white py-16">
      <div className="w-[85%] mx-auto">
        {/* HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="uppercase tracking-wide text-sm text-gray-500">
            Mamba Hotel – Tangalle, Sri Lanka
          </h3>
          <h1 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight">
            A Beachside Paradise <br /> Overlooking Goyambokka Beach
          </h1>
        </motion.div>

        {/* MAIN CONTENT SECTION */}
        <div className="grid md:grid-cols-2 items-start gap-10">
          {/* LEFT – Image Grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            {[image1, image2, image3, image4].map((img, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className={`relative rounded-2xl overflow-hidden group transition-all duration-500 ${
                  index === 0 || index === 2 ? "mt-[-30px]" : "mt-0"
                }`}
              >
                <img
                  src={img}
                  alt={`Hotel View ${index + 1}`}
                  className="h-[500px] w-full object-cover rounded-2xl transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>

          {/* RIGHT – Story + Highlights */}
          <motion.section
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100 h-full flex flex-col justify-start"
          >
            {/* OUR STORY */}{" "}
            <div className="mb-8">
              {" "}
              <h2 className="text-2xl font-semibold mb-4 text-teal-800">
                {" "}
                Our Story{" "}
              </h2>{" "}
              <p className="leading-relaxed mb-4 text-gray-700">
                {" "}
                Established in 2022, Mamba Hotel was born from the vision of{" "}
                <span className="font-medium">Dakshina Wijesinghe</span> to
                create a peaceful coastal retreat inspired by Sri Lanka’s
                breathtaking natural beauty. Located along the pristine shores
                of Goyambokka Beach, our hotel blends tropical elegance with
                warm island hospitality.{" "}
              </p>{" "}
              <p className="leading-relaxed mb-4 text-gray-700">
                {" "}
                From the gentle rhythm of ocean waves to the whisper of palm
                trees, every corner of Mamba invites guests to slow down, relax,
                and reconnect with nature. Whether you're seeking adventure or
                tranquility, our team ensures your stay is unforgettable.{" "}
              </p>{" "}
              <p className="leading-relaxed mb-4 text-gray-700">
                {" "}
                At Mamba Hotel, we believe that every stay should feel personal
                and unforgettable. Our staff is dedicated to curating
                experiences that blend adventure, comfort, and culture. Enjoy
                guided snorkeling tours, sunset sailing trips, or traditional
                Sri Lankan cooking classes that bring the island’s flavors to
                life.{" "}
              </p>{" "}
              <p className="leading-relaxed mb-4 text-gray-700">
                {" "}
                Sustainability is at the heart of our philosophy. We source
                ingredients locally, reduce single-use plastics, and work
                closely with local communities to ensure our presence supports
                the environment and economy. Your stay helps us make a positive
                impact while you enjoy the serenity of the coast.{" "}
              </p>{" "}
              <p className="text-gray-500 italic">
                {" "}
                “Immerse yourself in nature, culture, and luxury – Mamba Hotel
                is where every moment matters.”{" "}
              </p>{" "}
            </div>
            {/* HIGHLIGHTS + ICONS */}{" "}
            <div>
              {" "}
              <h2 className="text-2xl font-semibold mb-4 text-teal-800">
                {" "}
                Hotel Highlights{" "}
              </h2>{" "}
              <ul className="grid gap-3 list-disc pl-5 text-gray-700 mb-8">
                {" "}
                <li>
                  {" "}
                  <strong>Lush tropical gardens</strong> – stroll through our
                  serene greenery and outdoor lounges.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Free private parking</strong> – safe and convenient
                  access for all guests.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Evening entertainment</strong> – cultural shows and
                  live music that celebrate Sri Lankan spirit.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Gourmet beach bar</strong> – enjoy tropical cocktails
                  and fresh seafood right on the sand.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Adventure excursions</strong> – guided snorkeling,
                  diving, and island hopping trips.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Family-friendly activities</strong> – kid’s club,
                  games, and educational nature walks.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Exclusive suites</strong> – private balconies and
                  infinity views for a premium experience.{" "}
                </li>{" "}
              </ul>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {loveItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="p-5 rounded-full mb-3">{item.icon}</div>
                    <h3 className="font-medium text-gray-800">{item.title}</h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* OUR EXPERIENCE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-24"
        >
          <h2 className="text-4xl md:text-5xl font-light mt-4 text-[#c4b5ae] leading-tight mb-6 text-center">
            A Memorable <br /> Stay, Crafted for You
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {featureItems.map((item, index) => (
              <motion.div
                key={index}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl shadow-md p-6 text-center border border-teal-100"
              >
                <div className="bg-teal-50 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-teal-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* DISCOVER MORE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-24 relative rounded-2xl overflow-hidden bg-fixed bg-center bg-cover py-20 px-6 text-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="relative z-10 max-w-3xl mx-auto text-white">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              Discover the Heart of the Southern Coast
            </h2>
            <p className="mb-8 text-lg text-gray-200">
              From sunrise yoga to candlelit dinners by the shore, every moment
              is crafted to create lifelong memories.
            </p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="bg-teal-600 px-8 py-3 rounded-full font-medium shadow-lg hover:bg-teal-700 transition"
            >
              Explore More
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
