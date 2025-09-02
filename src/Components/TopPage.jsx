/* eslint-disable react/prop-types */
import  { useEffect } from "react";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS styles
import { Link } from "react-router-dom";

function TopPage({ heading, images }) {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000, // Animation duration (in milliseconds)
      once: true, // Whether animation should happen once or every time you scroll
    });
  }, []);

  return (
    <>
      <div
        className="breadcrumb-wrapper section-padding bg-cover"
        style={{
          backgroundImage: `url('${images}')`,
        }}
      >
        <div className="container">
          <div className="page-heading">
            <h1 className="aos-init" data-aos="fade-up" data-aos-delay="300">
              {heading}
            </h1>
            <ul className="breadcrumb-items aos-init" data-aos="fade-up" data-aos-delay="500">
              <li>
                <Link to="/">Home Page</Link>
              </li>
              <li>
                <i className="fal fa-minus"></i>
              </li>
              <li>{heading}</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopPage;
