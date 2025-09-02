import { Link } from "react-router-dom";
import TopPage from "../../Components/TopPage";
import Contact from "../Home/Contact";
import AOS from "aos"; // Import AOS
import "aos/dist/aos.css"; // Import AOS styles
import image2 from "../../assets/Imagesnew/Tower.jpeg";
import image3 from "../../assets/Imagesnew/Fiber.jpeg";
import image4 from "../../assets/Imagesnew/gbt.jpeg";
import { useEffect } from "react";
import { SiProcessingfoundation } from "react-icons/si";
import { IoIosConstruct } from "react-icons/io";
import { MdOutlineSettings } from "react-icons/md";
import { FaHandsHelping } from "react-icons/fa";


function Servicepage() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duration of animations
      easing: "ease-in-out", // Easing function
      once: true, // Animates once when scrolled into view
    });
  }, []);

  return (
    <>
      <TopPage
        heading={"our services"}
        images={
          "https://modinatheme.com/html/netband-html/assets/img/breadcrumb.jpg"
        }
      />
      <section className="service-section fix section-padding">
        <div className="container">
          <div className="section-title text-center">
            <span data-aos="fade-up">our Friends Telecom services</span>
            <h2 data-aos="fade-up" data-aos-delay="300">
              how we can assist you <br />
              with Tower Infra deployment.
            </h2>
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
                  <Link to="/Service">Site Assessment & Planning</Link>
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
      <section className="about-section fix section-padding">
        <div className="container">
          <div className="about-wrapper">
            <div className="row  ">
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
              <div
                className="col-lg-6 12  mt-5 mt-lg-12 "
                style={{ marginTop: "200px" }}
              >
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Fiber (Ftth Laying)
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    Friends Telecom, we provide professional underground fiber
                    optic laying services, delivering high-performance and
                    reliable connectivity solutions for your business or network
                    infrastructure. Our team is experienced in planning,
                    designing, and installing fiber optic underground methods
                    that ensure durability, minimal disruption, and long-term
                    reliability.We strive to bring the power of next-gen
                    connectivity to every corner, ensuring a seamless and
                    reliable experience for all.
                  </p>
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
              <div className="col-lg-6 mt-5 mt-lg-5">
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                      Tower Infra Deployment
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    At Friends Telecom, we recognize that reliable and robust
                    tower infrastructure is the backbone of modern
                    telecommunication networks. Our tower solutions are designed
                    to support the ever-growing demand for mobile and wireless
                    connectivity, ensuring that businesses, communities, and
                    individuals stay connected, no matter where they are. <br />
                    Our tower infrastructure services provide a comprehensive
                    approach, from initial site assessment and planning to the
                    design, construction, and ongoing maintenance of telecom
                    towers. We focus on delivering scalable and cost-effective
                    solutions that meet the unique needs of each project while
                    adhering to the highest standards of safety, compliance, and
                    environmental responsibility.
                  </p>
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
            <div className="row  ">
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
              <div
                className="col-lg-6 12  mt-5 mt-lg-12 "
                style={{ marginTop: "200px" }}
              >
                <div className="about-content">
                  <div className="section-title">
                    <h2 data-aos="fade-up" data-aos-delay="300">
                    Delivering cost-effective GBT & RTT deployments
                    </h2>
                  </div>
                  <p
                    className="mt-4 mt-md-0"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    At Friends Telecom , we are committed to providing comprehensive deployment services for telecom infrastructure, with a specialization in GBT (Ground-Based Towers)  and  RTT (Rooftop Towers). Our goal is to deliver efficient, cost-effective, and reliable solutions that meet the growing demands of modern telecommunication networks. From space acquisition to design, installation and coordination, we manage every aspect of the deployment process to ensure a smooth and seamless experience. We have successfully delivered numerous projects for major telecom companies, consistently meeting deadlines and exceeding expectations.

                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Contact />
    </>
  );
}

export default Servicepage;
