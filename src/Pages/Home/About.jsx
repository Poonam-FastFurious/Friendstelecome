import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import image from "../../assets/Imagesnew/homeimages.jpeg";
function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 }); // Initialize AOS animations
  }, []);

  return (
    <>
      <section className="about-section section-padding">
        <div className="container">
          <div className="about-wrapper-2">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div
                    className="about-image-1 bg-cover wow fadeInLeft"
                    data-wow-delay=".3s"
                    style={{
                      backgroundImage:
                        "url('https://modinatheme.com/html/netband-html/assets/img/about/about-5.jpg')",
                    }}
                  >
                    <div
                      className="about-image-2 wow fadeInUp"
                      data-wow-delay=".5s"
                    >
                      <img src={image} alt="about-img" />
                    </div>
                  </div>
                  <div className="circle-shape">
                    <img
                      src="https://modinatheme.com/html/netband-html/assets/img/about/circle-2.png"
                      alt="img"
                      className="text-circle"
                    />
                    <div className="about-title">
                      <h2>
                        <span className="count">5</span>
                      </h2>
                      <p>Years of Experince</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title style-2">
                    <span className="wow fadeInUp">BEST NETWORK SOLUTIONS</span>
                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                      The network
                      <span> roll-out occurs </span> in the following phases
                    </h2>
                  </div>

                  <div className="tab-content">
                    <div className="tab-pane fade show active" role="tabpanel">
                      <div className="about-tabs-area">
                        <div className="about-list-items">
                          <ul className="wow fadeInUp" data-wow-delay=".4s">
                            <li>
                              <i className="far fa-check"></i>
                              Pre-Lease Drawings
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              Lease Drawing Package
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              Build Permit Application Package
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              Environmental Permit Application Package
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              Site-Specific Detailed Design
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              Environmental Permit Application Package
                            </li>
                            <li>
                              <i className="far fa-check"></i>
                              As-Built Documentation
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
