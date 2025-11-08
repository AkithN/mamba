import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTripadvisor,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-3xl font-light text-teal-500 mb-4">
                MAMBA
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Nestled along the shores of Goyambokka Beach, Mamba offers
                an unforgettable coastal experience — where fine dining,
                tropical serenity, and Sri Lankan hospitality meet.
              </p>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              {[FaFacebookF, FaInstagram, FaTripadvisor].map((Icon, i) => (
                <a
                  key={i}
                  href="/"
                  className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center hover:bg-teal-700 transition-colors duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Restaurant & Dining */}
          <div>
            <h4 className="text-lg font-medium text-teal-500 mb-6">
              Restaurant & Dining
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Ocean View Restaurant",
                "Beach Bar & Lounge",
                "Private Candlelight Dinners",
                "Sri Lankan Cuisine",
                "Seafood Specials",
                "Cocktail Evenings",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="/"
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="text-lg text-teal-500 font-medium mb-6">
              Experiences
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Spa & Wellness",
                "Beachfront Events",
                "Cultural Nights",
                "Adventure Tours",
                "Yoga Sessions",
                "Special Offers",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="/"
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-lg font-medium text-teal-500 mb-6">
              Contact & Reservations
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start space-x-3">
                <FaPhone className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Reservations</p>
                  <p className="text-white">+94 71 234 5678</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaEnvelope className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Email</p>
                  <p className="text-white">info@mambahotel.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Location</p>
                  <p className="text-white">
                    Goyambokka Beach, Tangalle, Sri Lanka
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-sm font-medium text-teal-500 mb-3">
                Quick Links
              </h5>
              <ul className="space-y-2 text-sm">
                {["About Us", "Gallery", "Careers", "Contact"].map(
                  (item, i) => (
                    <li key={i}>
                      <a
                        href="/"
                        className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
              {[
                "Privacy Policy",
                "Terms of Use",
                "Sustainability",
                "Accessibility",
              ].map((item, i) => (
                <a
                  key={i}
                  href="/"
                  className="hover:text-teal-400 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="text-sm text-gray-400">
              <p>&copy; 2025 Mamba Hotel & Restaurant. All rights reserved.</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-500">
              Designed with ❤️ in Tangalle | A Coastal Retreat by Mamba Group
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
