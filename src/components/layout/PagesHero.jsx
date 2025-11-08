import React from "react";
import { useLocation } from "react-router-dom";

const heroData = {
  "/rooms": {
    title: "Luxury Rooms & Suites",
    description: "Experience unmatched comfort and elegance in our well-designed rooms.",
    image: "https://images.unsplash.com/photo-1559599238-f6e940e64196?auto=format&fit=crop&w=1500&q=80", // sample image
  },
  "/dining": {
    title: "Fine Dining Experience",
    description: "Savour world-class cuisine crafted by our expert chefs.",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1500&q=80",
  },
  "/leisure": {
    title: "Relax & Rejuvenate",
    description: "Unwind with our spa, pool, and leisure facilities.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80",
  },
  "/festive-celebrations": {
    title: "Celebrate Special Moments",
    description: "Host your dream event in a stunning setting.",
    image: "https://images.unsplash.com/photo-1515165562835-a17b7a200d6c?auto=format&fit=crop&w=1500&q=80",
  },
  "/gallery": {
    title: "Explore Our Gallery",
    description: "Discover the beauty of our resort through images.",
    image: "https://images.unsplash.com/photo-1462390628395-eccf3a82e222?auto=format&fit=crop&w=1500&q=80",
  },
  "/contact-us": {
    title: "Get in Touch",
    description: "We’d love to hear from you. Reach out for inquiries or bookings.",
    image: "https://images.unsplash.com/photo-1473925705197-ef03c0ff07e0?auto=format&fit=crop&w=1500&q=80",
  },
};

const PagesHero = () => {
  const location = useLocation();
  const path = location.pathname;

  // If the path doesn’t match exactly one of our keys, fallback to rooms
  const data = heroData[path] || heroData["/rooms"];

  return (
    <section
      className="relative flex items-center justify-center h-[70vh] text-center text-white"
      style={{
        backgroundImage: `url(${data.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay dark */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{data.title}</h1>
        <p className="text-lg md:text-xl">{data.description}</p>
      </div>
    </section>
  );
};

export default PagesHero;
