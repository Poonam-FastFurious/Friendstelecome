import TopPage from "../../Components/TopPage";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS styles
import { useEffect } from "react";
import  image from "../../assets/Imagesnew/Aboutus.jpeg"
import  image2 from "../../assets/Imagesnew/About.jpeg"
function AboutUs() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duration of animations
      easing: "ease-in-out", // Easing function
      once: true, // Animates once when scrolled into view
    });
  }, []);

  return (
    <>
      <TopPage heading={"AboutUs"} images={"https://modinatheme.com/html/netband-html/assets/img/breadcrumb.jpg"} />
      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row">
              <div className="col-lg-6">
                <div className="about-image-items">
                  <div className="circle-shape">
                    <img src="https://modinatheme.com/html/netband-html/assets/img/about/circle.png" alt="img" className="text-circle"/>
                    <div className="award-img">
                      <img src="https://modinatheme.com/html/netband-html/assets/img/about/award.png" alt="img"/>
                    </div>
                  </div>
                  <div className="border-shape">
                    <img src="https://modinatheme.com/html/netband-html/assets/img/about/border-shape.png" alt="shape-img"/>
                  </div>
                  <div
                    className="about-image bg-cover"
                    data-aos="fade-left"
                    data-aos-delay="300"
                    style={{ backgroundImage: `url('${image2}')` }}
                  >
                    <div className="about-image-2" data-aos="fade-up" data-aos-delay="500">
                      <img src={image} alt="about-img"/>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <div className="about-content">
                  <div className="section-title">
                    <span data-aos="fade-up">Welcome to Our Friends Telecom</span>
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      We Prominent Truly trusted
                      Tower Or  Infra solutions
                    </h2>
                  </div>
                  <p className="mt-4 mt-md-0" data-aos="fade-up" data-aos-delay="500">
                    Our expertise lies in preparing detailed design documents for the construction of mobile and wireless telecommunication sites, supporting service providers through various phases of network roll-out. We handle both new tower constructions and upgrades to existing towers, providing designs for antenna and cable support structures, bill of materials for projects, and equipment support for concrete foundations and slabs.
                  </p>
                  <ul className="about-list" data-aos="fade-up" data-aos-delay="700">
                    <li>
                      <i className="far fa-check me-2"></i>
                      A&E (Architecture and Engineering) Services
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Structural Engineering Analysis
                    </li>
                    <li>
                      <i className="far fa-check me-2"></i>
                      Environmental Consulting and Analysis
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

export default AboutUs;
