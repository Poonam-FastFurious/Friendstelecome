import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

function Contact() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <section
        className="contact-section-2 fix section-padding bg-cover"
        style={{
          backgroundImage:
            "url('https://modinatheme.com/html/netband-html/assets/img/contact-bg.jpg')",
        }}
      >
        <div className="contact-image">
          <img
            src="https://modinatheme.com/html/netband-html/assets/img/contact-2.png"
            alt="contact-img"
          />
        </div>
        <div className="container">
          <div className="contact-wrapper-2">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="contact-content">
                  <div className="section-title style-2">
                    <span data-aos="fade-up">Tower Infra Support</span>
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      let,s work together
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Please email your questions / feedback to us and we shall
                    get back to you as soon as possible. <br />
                  </p>
                  <div className="contact-info-area">
                    <div
                      className="contact-info-items mb-4"
                      data-aos="fade-up"
                      data-aos-delay="700"
                    >
                      <div className="icon">
                        <i className="far fa-phone"></i>
                      </div>
                      <div className="content">
                        <p>Call For Inquiry</p>
                        <h3>
                          <Link to="tel:+918588995299">+91 8588995299</Link>
                        </h3>
                      </div>
                    </div>
                    <div
                      className="contact-info-items mb-4"
                      data-aos="fade-up"
                      data-aos-delay="800"
                    >
                      <div className="icon">
                        <i className="fal fa-envelope"></i>
                      </div>
                      <div>
                        <p>Send Us Email</p>
                        <h6>
                          <Link to="mailto:info@friendstelecom.co.in">
                            info@friendstelecom.co.in
                          </Link>
                        </h6>
                      </div>
                    </div>
                    <div
                      className="contact-info-items mb-4"
                      data-aos="fade-up"
                      data-aos-delay="900"
                    >
                      <div className="icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="">
                        <p>Location</p>
                        <h3>
                          Unit No.04, Ground Floor, Plot No.19, Veer Savarkar
                          Block, Shakarpur, Delhi-110092
                        </h3>
                      </div>
                    </div>
                    <div
                      className="contact-info-items"
                      data-aos="fade-up"
                      data-aos-delay="900"
                    >
                      <div className="icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="">
                        <p>Location</p>
                        <h3>
                          820-8TH FLOOR, TOWER-B, I- THUM, SECTOR-62 NOIDA -
                          U.P. 201301
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="contact-box">
                  <div className="contact-title">
                    <h3 data-aos="fade-up" data-aos-delay="300">
                      Need Help For Installation Tower!
                    </h3>
                    <p data-aos="fade-up" data-aos-delay="500">
                      We’re excited to support your upcoming projects. Let’s
                      collaborate and achieve great results together!
                    </p>
                  </div>
                  <div className="contact-form-items">
                    <form>
                      <div className="row g-3">
                        <div
                          className="col-lg-6"
                          data-aos="fade-up"
                          data-aos-delay="300"
                        >
                          <div className="form-clt">
                            <input
                              type="text"
                              name="name"
                              id="name"
                              placeholder="Name"
                            />
                            <div className="icon">
                              <i className="far fa-user"></i>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-6"
                          data-aos="fade-up"
                          data-aos-delay="500"
                        >
                          <div className="form-clt">
                            <input
                              type="text"
                              name="email"
                              id="email"
                              placeholder="Email"
                            />
                            <div className="icon">
                              <i className="far fa-envelope"></i>
                            </div>
                          </div>
                        </div>
                        <div
                          className="col-lg-12"
                          data-aos="fade-up"
                          data-aos-delay="500"
                        >
                          <div className="form-clt">
                            <input
                              type="text"
                              name="email"
                              id="email"
                              placeholder="Subject"
                            />
                          </div>
                        </div>

                        <div
                          className="col-lg-12"
                          data-aos="fade-up"
                          data-aos-delay="500"
                        >
                          <div className="form-clt">
                            <textarea
                              name="message"
                              id="message"
                              placeholder="Write Your Message"
                            ></textarea>
                          </div>
                        </div>
                        <div
                          className="col-lg-12"
                          data-aos="fade-up"
                          data-aos-delay="400"
                        >
                          <button className="theme-btn theme-btn-2">
                            <span>
                              Send Us Messages
                              <i className="fas fa-chevron-right"></i>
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
        </div>
      </section>
    </>
  );
}

export default Contact;
