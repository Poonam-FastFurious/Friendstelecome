import { useEffect, useState } from "react";
import logo from "../assets/Imagesnew/FT-logo-1.png";
import { Link, useLocation } from "react-router-dom";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const location = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Smooth scrolling
    });
  }, [location.pathname]);

  return (
    <>
      <Drawer open={isOpen} onClose={toggleDrawer} direction="left">
        <header
          className="flex xl:hidden flex-col relative"
          style={{ padding: "10px" }}
        >
          <div className="h-16 bg-white  text-black flex items-center justify-between fixed top-0 left-0 z-50 w-full px-2.5">
            <Link to="/" aria-label="logo">
              <img src={logo} alt="logo" className=" w-36 h-auto" />
            </Link>
          </div>
          <div className="transition-all duration-300">
            <div
              className={`fixed h-screen overflow-y-scroll w-full top-16 transition-all duration-300 ${
                isOpen ? "left-0" : "-left-full"
              }`}
            >
              <div className="flex gap-28 flex-col pl-5 pt-5">
                <ul className="flex gap-5 flex-col text-paragraph text-base leading-5 font-medium font-inter">
                  <li className="has-dropdown ">
                    <Link to="/" onClick={toggleDrawer}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/AboutUs" onClick={toggleDrawer}>About</Link>
                  </li>
                  <li>
                    <Link to="/Service" onClick={toggleDrawer}>Services</Link>
                  </li>
                  <li className="has-dropdown">
                    <Link to="/Proces" onClick={toggleDrawer}>Process</Link>
                  </li>
                  <li>
                    <Link to="/contact" onClick={toggleDrawer}>Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </header>
      </Drawer>

      <header className="header-section-3">
        <div id="header-sticky" className="header-3">
          <div className="container">
            <div className="mega-menu-wrapper">
              <div className="header-main">
                <div className="logo">
                  <Link to="/" className="header-logo">
                    <img src={logo} alt="logo-img" />
                  </Link>
                </div>
                <div className="">
                  <div className="mean__menu-wrapper">
                    <div className="main-menu">
                      <nav id="mobile-menu">
                        <ul className="d-none d-lg-flex">
                          <li className="has-dropdown active menu-thumb ">
                            <Link to="/">Home</Link>
                          </li>
                          <li>
                            <Link to="/About">About</Link>
                          </li>
                          <li>
                            <Link to="/Service">Services</Link>
                          </li>
                          <li className="has-dropdown">
                            <Link to="/process">Process</Link>
                          </li>
                          <li>
                            <Link to="/contact">Contact</Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                </div>
                <div className="header-right d-flex justify-content-end align-items-center">
                  <div className="header-button">
                    <Link to="/contact" className="theme-btn theme-btn-2">
                      <span>
                        contact us
                        <i className="fas fa-chevron-right"></i>
                      </span>
                    </Link>
                  </div>
                  <div
                    className="header__hamburger d-xl-block my-auto"
                    onClick={toggleDrawer}
                  >
                    <div className="sidebar__toggle">
                      <div className="header-bar">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
