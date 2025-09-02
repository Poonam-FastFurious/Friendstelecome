import { Link } from "react-router-dom";
import TopPage from "../../Components/TopPage";

import { useEffect } from "react";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS styles

function Contactus() {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000, // Animation duration (in milliseconds)
      once: true, // Whether animation should happen once or every time you scroll
    });
  }, []);

  return (
    <>
      <TopPage
        heading={"Contact Us"}
        images={
          "https://modinatheme.com/html/netband-html/assets/img/breadcrumb.jpg"
        }
      />
      {/* <!--<< Contact Section Start >>--> */}
      <section className="contact-main-area fix section-padding">
        <div className="container">
          <div className="contact-main-wrapper">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="contact-content">
                  <div className="section-title mb-2">
                    <span className="aos-init" data-aos="fade-up">
                      Get In Touch
                    </span>
                    <h2
                      className="aos-init"
                      data-aos="fade-up"
                      data-aos-delay="300"
                    >
                      Contact Us
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0 aos-init"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    Please email your questions / feedback to us and we shall
                    get back to you as soon as possible. You can also contact us
                    at our office address.
                  </p>
                  <div className="row g-4 mt-3">
                    <div
                      className="col-lg-6 aos-init"
                      data-aos="fade-up"
                      data-aos-delay="300"
                    >
                      <div className="info-items">
                        <div className="icon">
                          <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <div className="content">
                          <h5>Location</h5>
                          <p>
                          Unit No.04, Ground Floor, Plot No.19, Veer Savarkar Block,  
                            <br />
                            Shakarpur, Delhi-110092
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6 aos-init"
                      data-aos="fade-up"
                      data-aos-delay="300"
                    >
                      <div className="info-items">
                        <div className="icon">
                          <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <div className="content">
                          <h5>Location</h5>
                          <p>
                         820-8TH FLOOR, TOWER-B,  <br />
                         I- THUM, SECTOR-62
                            <br />
                            NOIDA - U.P. 201301   
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6 aos-init"
                      data-aos="fade-up"
                      data-aos-delay="500"
                    >
                      <div className="info-items">
                        <div className="icon">
                          <i className="far fa-phone"></i>
                        </div>
                        <div className="content">
                          <h5>Phone</h5>
                          <Link to="tel:+91 8588995299">
                          +91 8588995299
                          </Link>{" "}
                          <br />
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6 aos-init"
                      data-aos="fade-up"
                      data-aos-delay="700"
                    >
                      <div className="info-items">
                        <div className="icon">
                          <i className="fal fa-envelope"></i>
                        </div>
                        <div className="content">
                          <h5>Email</h5>
                          <Link
                            to="mailto:info@friendstelecom.co.in"
                            className="link"
                          >
                           info@friendstelecom.co.in
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div
                      className="col-lg-6 aos-init"
                      data-aos="fade-up"
                      data-aos-delay="900"
                    >
                      <div className="info-items">
                        <div className="icon">
                          <i className="fad fa-share-alt"></i>
                        </div>
                        <div className="content">
                          <h5>Social</h5>
                          <div className="social-icon d-flex align-items-center">
                            <Link to="#">
                              <i className="fab fa-facebook-f"></i>
                            </Link>
                            <Link to="#">
                              <i className="fab fa-twitter"></i>
                            </Link>
                            <Link to="#">
                              <i className="fab fa-vimeo-v"></i>
                            </Link>
                            <Link to="#">
                              <i className="fab fa-pinterest-p"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="contact-image aos-init"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <img
                      src={
                        "https://modinatheme.com/html/netband-html/assets/img/contact.jpg"
                      }
                      alt="img"
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="contact-form-items">
                  <div className="contact-title">
                    <h3
                      className="aos-init"
                      data-aos="fade-up"
                      data-aos-delay="300"
                    >
                      We Would Love To Help You
                    </h3>
                    <p
                      className="aos-init"
                      data-aos="fade-up"
                      data-aos-delay="500"
                    >
                      Your email address will not be published. Required fields
                      are marked *
                    </p>
                  </div>
                  <form action="contact.php" id="contact-form" method="POST">
                    <div className="row g-4">
                      <div
                        className="col-lg-12 aos-init"
                        data-aos="fade-up"
                        data-aos-delay="300"
                      >
                        <div className="form-clt">
                          <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Your Name*"
                          />
                          <div className="icon">
                            <i className="fal fa-user"></i>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-12 aos-init"
                        data-aos="fade-up"
                        data-aos-delay="500"
                      >
                        <div className="form-clt">
                          <input
                            type="text"
                            name="email"
                            id="email"
                            placeholder="Email Address*"
                          />
                          <div className="icon">
                            <i className="fal fa-envelope"></i>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-12 aos-init"
                        data-aos="fade-up"
                        data-aos-delay="700"
                      >
                        <div className="form-clt">
                          <textarea
                            name="message"
                            id="message"
                            placeholder="Enter Your Message here"
                          ></textarea>
                          <div className="icon">
                            <i className="fal fa-edit"></i>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-lg-6 aos-init"
                        data-aos="fade-up"
                        data-aos-delay="800"
                      >
                        <button type="submit" className="theme-btn">
                          <span>
                            <i className="fal fa-paper-plane"></i>Get In Touch
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contactus;
