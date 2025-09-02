import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AOS from "aos";
import "aos/dist/aos.css";
import banner from "../../assets/Imagesnew/HomeBanner.jpeg";
import banner2 from "../../assets/Imagesnew/Homebanner3.jpeg";
import { Link } from "react-router-dom";

function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      delay: 200,
    });
  }, []);

  return (
    <section className="hero-section hero-1 style-hero-3">
      <div className="array-button-2">
        <button className="array-prev">
          <i className="fas fa-chevron-left"></i>
        </button>
        <button className="array-next">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        navigation={{
          nextEl: ".array-next",
          prevEl: ".array-prev",
        }}
        autoplay={{ delay: 5000 }}
        modules={[Navigation, Pagination, Autoplay, A11y]}
      >
        <SwiperSlide>
          <div
            className="hero-image bg-cover"
            style={{ backgroundImage: `url('${banner}')` }}
          ></div>
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-8 col-lg-9">
                <div className="hero-content">
                  <h6 data-aos="fade-up" data-aos-delay="300">
                    Fiber Future
                  </h6>
                  <h1
                    className="text-white"
                    data-aos="fade-up"
                    data-aos-delay="500"
                    data-aos-easing="linear"
                    data-aos-duration="1500"
                  >
                    Accelerating FTTH Deployment <br /> For Best Connectivity
                  </h1>
                  <Link
                    to="/Contact"
                    className="theme-btn theme-btn-2"
                    data-aos="fade-up"
                    data-aos-delay="900"
                  >
                    <span>
                      Learn More <i className="fas fa-chevron-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="hero-image bg-cover"
            style={{
              backgroundImage: `url('https://modinatheme.com/html/netband-html/assets/img/hero/hero-6.jpg')`,
            }}
          ></div>
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-8 col-lg-9">
                <div className="hero-content">
                  <h6 data-aos="fade-up" data-aos-delay="300">
                    Unlocking Urban Connectivity
                  </h6>
                  <h1
                    className="text-white"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Small Cell Deplyoment for <br /> Dense Environments
                  </h1>
                  <Link
                    to="/Contact"
                    className="theme-btn theme-btn-2"
                    data-aos="fade-up"
                    data-aos-delay="900"
                  >
                    <span>
                      Learn More <i className="fas fa-chevron-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="hero-image bg-cover"
            style={{
              backgroundImage: `url('${banner2}')`,
            }}
          ></div>
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-xl-8 col-lg-9">
                <div className="hero-content">
                  <h6 data-aos="fade-up" data-aos-delay="300">
                  For Network Growth
                  </h6>
                  <h1
                    className="text-white"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                  Delivering  <br />cost-effective  <br /> GBT & RTT deployments
                  </h1>
                  <Link
                    to="/Contact"
                    className="theme-btn theme-btn-2"
                    data-aos="fade-up"
                    data-aos-delay="900"
                  >
                    <span>
                      Learn More <i className="fas fa-chevron-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

export default Hero;
