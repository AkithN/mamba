import React from "react";
import Navbar from "../components/common/Navbar";
import Hero from "../components/layout/Hero";
import AboutMamba from "../components/layout/AboutMamba";
import Footer from "../components/common/Footer";
import Rooms from "../components/layout/Rooms";
import Restaurant from "../components/layout/Restaurant";
import Location from "../components/layout/Location";
import Contact from "../components/layout/Contact";
import Gallery from "../components/layout/Gallery";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutMamba />
      <Rooms />
      <Gallery />
      <Restaurant />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;
