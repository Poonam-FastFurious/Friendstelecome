import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Imagesnew/FT-logo-WHITE.png";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS styles

function Footer() {
  const location = useLocation();

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000, // Animation duration (in milliseconds)
      once: true, // Whether animation should happen once or every time you scroll
    });

    // Scroll to top on pathname change
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  return (
    <footer className="footer-section section-bg-3">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo" data-aos="fade-up" data-aos-delay="300">
            <Link to="/">
              <img src={logo} alt="Logo" />
            </Link>
          </div>
          {/* <ul data-aos="fade-up" data-aos-delay="500">
            <li>
              <i className="fab fa-facebook-f"></i>
              <Link to="#">Facebook</Link>
            </li>
            <li>
              <i className="fab fa-twitter"></i>
              <Link to="#">Twitter</Link>
            </li>
            <li>
              <i className="fab fa-linkedin-in"></i>
              <Link to="#">LinkedIn</Link>
            </li>
            <li>
              <i className="fab fa-instagram"></i>
              <Link to="#">Instagram</Link>
            </li>
          </ul> */}
        </div>
        <div className="footer-widgets-wrapper">
          <div className="row">
            <div
              className="col-xl-6 col-sm-12 col-md-8 col-lg-6"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="single-footer-widget me-4">
                <div className="widget-head">
                  <h3>Subscribe Newsletter</h3>
                </div>
                <div className="footer-content">
                  <p>
                    We are the pioneers in the manufacturing of integrated
                    solutions which has contributed in creating new meanings for
                    Tower Infra Solutions
                  </p>
                  <div className="newsletter-items">
                    <div className="form-clt">
                      <input
                        type="text"
                        name="email"
                        id="email2"
                        placeholder="Email Address"
                      />
                    </div>
                    <button className="theme-btn hover-white" type="submit">
                      <span>
                        Send <i className="fas fa-chevron-right"></i>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-xl-3 ps-lg-5 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="single-footer-widget">
                <div className="widget-head">
                  <h5>Menu</h5>
                </div>
                <ul className="list-items">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/About">About</Link>
                  </li>
                  <li>
                    <Link to="/Service">Services</Link>
                  </li>
                  <li>
                    <Link to="/process">Process</Link>
                  </li>
                  <li>
                    <Link to="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="col-xl-3 ps-lg-5 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              <div className="single-footer-widget">
                <div className="widget-head">
                  <h5>Locations:</h5>
                </div>
                
                <div className="footer-address-text">
                  <p>
                    Unit No.04, Ground Floor, Plot No.19, Veer Savarkar Block,
                    Shakarpur, Delhi-110092
                  </p>
                  <p>
                    
                  </p>
                 
                </div>
                 <div className="widget-head">
                  <h5>Locations:</h5>
                </div>
                
                <div className="footer-address-text">
                  <p>820-8TH FLOOR, TOWER-B, I- THUM, SECTOR-62 NOIDA - U.P. 201301
                  </p>
                  <p>
                    
                  </p>
                  <h5>Contact</h5>
                  <Link
                    to="mailto:info@friendstelecom.co.in"
                    className="link-mail"
                  >
                    info@friendstelecom.co.in
                  </Link>
                  <h5 className="pt-3">
                    <Link to="tel:+91 8588995299">+91 8588995299</Link>
                  </h5>
                </div>  
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom style-2">
        <div className="container">
          <div className="footer-wrapper d-flex align-items-center justify-content-between">
            <p>
              Copyright © 2024 <Link to="/">FriendsTelecom</Link>. All Rights
              Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
