import "./App.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome.css";
import "./assets/css/animate.css";
import "./assets/css/magnific-popup.css";
import "./assets/css/meanmenu.css";
import "./assets/css/slick.css";
import "./assets/css/swiper-bundle.min.css";
import "./assets/css/nice-select.css";
import "./assets/css/main.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Header from "./Utils/Header";
import Footer from "./Utils/Footer";
import Contactus from "./Pages/Contact/Contactus";
import Servicepage from "./Pages/Services/Servicepage";
import AboutUs from "./Pages/Aboutus/AboutUs";
import Process from "./Pages/Process/Process";
import "animate.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/Service" element={<Servicepage />} />
          <Route path="/About" element={<AboutUs />} />
          <Route path="/process" element={<Process />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
