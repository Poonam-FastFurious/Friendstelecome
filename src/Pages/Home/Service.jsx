import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { IoIosConstruct } from "react-icons/io";
import { FaHandsHelping } from "react-icons/fa";
import { SiProcessingfoundation } from "react-icons/si";
import { MdOutlineSettings } from "react-icons/md";

function Service() {
  useEffect(() => {
    AOS.init({ duration: 1000 }); // Initialize AOS with default options
  }, []);

  return (
    <>
      <section className="service-section section-bg-4 fix section-padding">
        <div className="container">
          <div className="title-section-area">
            <div className="section-title style-2">
              <span data-aos="fade-up">Our Experties</span>
              <h2 data-aos="fade-up" data-aos-delay="300">
                Our Process <br />
              </h2>
            </div>
          </div>
          <div className="service-wrapper-3">
            <div
              className="service-box-items style-2"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="icon">
              <SiProcessingfoundation />


              </div>
              <div className="content">
                <h6>
                  <Link to="#">Site Assessment & Planning</Link>
                </h6>
              </div>
            </div>
            <div
              className="service-box-items style-2 active"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="icon">
              

                <i className="flaticon-connection"></i>
              </div>
              <div className="content">
                <h6>
                  <Link to="/Service">
                    Design & Engineering <br /> <br />
                  </Link>
                </h6>
              </div>
            </div>
            <div
              className="service-box-items style-2"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              <div className="icon">
              <IoIosConstruct />
              </div>
              <div className="content">
                <h6>
                  <Link to="/Service">Construction & Installation</Link>
                </h6>
              </div>
            </div>
            <div
              className="service-box-items style-2"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <div className="icon">
              <MdOutlineSettings />

              </div>
              <div className="content">
                <h6>
                  <Link to="/Service">
                    Testing & Integration <br /> <br />
                  </Link>
                </h6>
              </div>
            </div>
            <div
              className="service-box-items style-2"
              data-aos="fade-up"
              data-aos-delay="900"
            >
              <div className="icon">
              <FaHandsHelping />

              </div>
              <div className="content">
                <h6>
                  <Link to="/Service">Ongoing Maintenance & Support</Link>
                </h6>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </>
  );
}

export default Service;
