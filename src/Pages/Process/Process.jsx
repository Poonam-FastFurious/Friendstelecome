import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Make sure you import AOS styles
import TopPage from "../../Components/TopPage";
import image1 from "../../assets/Imagesnew/process/Constuction.jpeg";
import image2 from "../../assets/Imagesnew/process/designe.jpeg";
import image3 from "../../assets/Imagesnew/process/Planing.jpeg";
import image4 from "../../assets/Imagesnew/process/Suport.jpeg";
import image5 from "../../assets/Imagesnew/process/Testing.jpeg";
function Process() {
  useEffect(() => {
    // Initialize AOS on component mount
    AOS.init({
      duration: 1000, // Animation duration
      easing: "ease-in-out", // Easing function
      once: true, // Animation should happen only once
    });
  }, []);

  return (
    <>
      <TopPage
        heading={"Our Process"}
        images={
          "https://modinatheme.com/html/netband-html/assets/img/breadcrumb.jpg"
        }
      />
      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="border-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png"
                      alt="shape-img"
                    />
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image3}')` }}
                  ></div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Site Assessment & Planning
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Identify and evaluate suitable locations for tower
                    installation, considering factors like terrain, zoning laws,
                    and environmental impact.
                  </p>
                  <ul
                    className="about-list"
                    data-aos="fade-up"
                    data-aos-delay="700"
                  >
                    <li>
                      <i className="far fa-check me-2"></i>
                      Terrain Evaluation
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Zoning and Local Regulations
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Environmental Impact
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Utility Accessibility
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Regulatory Approvals
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Design & Engineering
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Develop detailed, compliant, and scalable designs for the
                    tower structure, foundation, and network components.
                  </p>
                  <ul
                    className="about-list"
                    data-aos="fade-up"
                    data-aos-delay="700"
                  >
                    <li>
                      <i className="far fa-check me-2"></i>
                      Structural Design
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Foundation Design
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Tower Configuration
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Safety Standards
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Environmental Compliance
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="border-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png"
                      alt="shape-img"
                    />
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image2}')` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="border-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png"
                      alt="shape-img"
                    />
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image1}')` }}
                  ></div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Construction & Installation
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Build and install the telecom infrastructure as per the
                    approved design.
                  </p>
                  <ul
                    className="about-list"
                    data-aos="fade-up"
                    data-aos-delay="700"
                  >
                    <li>
                      <i className="far fa-check me-2"></i>
                      Site Preparation
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Tower Construction
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Network Equipment Installation
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Power Supply Installation
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Testing of Basic Systems
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Testing & Integration
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Ensure the tower and network equipment are operational and
                    integrated with the client’s existing infrastructure.
                  </p>
                  <ul
                    className="about-list"
                    data-aos="fade-up"
                    data-aos-delay="700"
                  >
                    <li>
                      <i className="far fa-check me-2"></i>
                      System Testing
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Signal Testing
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Integration with Client Infrastructur
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Safety and Compliance Checks
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="border-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png"
                      alt="shape-img"
                    />
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image5}')` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="border-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png"
                      alt="shape-img"
                    />
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image4}')` }}
                  ></div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Maintenance & Support
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Provide ongoing maintenance, support, and optimization to
                    ensure long-term performance.
                  </p>
                  <ul
                    className="about-list"
                    data-aos="fade-up"
                    data-aos-delay="700"
                  >
                    <li>
                      <i className="far fa-check me-2"></i>
                      Routine Inspections
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Performance Monitoring
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Preventive Maintenance
                    </li>{" "}
                    <li>
                      <i className="far fa-check me-2"></i>
                      Repairs and Upgrades
                    </li>{" "}
                    <li>
                      <i className="far fa-check me-2"></i>
                      Emergency Support
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Process;
