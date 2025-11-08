import { Routes, Route } from "react-router-dom";
import Home from "../pages/HomePage";
import Rooms from "../pages/Rooms";
import Dining from "../pages/Dining";
import Leisure from "../pages/Leisure";
import FestiveCelebrations from "../pages/FestiveCelebrations";
import Gallery from "../pages/Gallery";
import Contact from "../pages/ContactUs";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<Rooms/>} />
      <Route path="/dining" element={<Dining />} />
      <Route path="/leisure" element={<Leisure />} />
      <Route path="/festive-celebrations" element={<FestiveCelebrations />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact-us" element={<Contact />} />
    </Routes>
  );
};

export default AppRoutes;
