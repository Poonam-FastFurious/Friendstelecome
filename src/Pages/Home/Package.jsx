/* eslint-disable react/prop-types */
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Package({heading,image,subheading}) {
  useEffect(() => {
    AOS.init({ duration: 1000 }); // Initialize AOS animations
  }, []);

  return (
    <>
      <section
        className="choose-package-section bg-cover section-padding"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      >
        <div className="container">
          <div className="choose-package-wrapper">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="choose-package-content">
                  <div className="section-title">
                    <span data-aos="fade-up">{subheading}</span>
                    <h2 data-aos="fade-up" data-aos-delay="300">
                     
                      {heading}
                    </h2>
                  </div>

                  <div className="tab-content">
                    <p>
                      In today’s highly competitive telecom industry, operators
                      are increasingly seeking cost-effective solutions to stay
                      ahead. Outsourcing network-related services such as
                      installation, construction, design, maintenance, and
                      inspection has become essential for reducing operational
                      costs. At Friends Telecom, we embrace the challenges of
                      the telecom sector, providing reliable and efficient
                      outsourcing solutions tailored to meet your needs. Let us
                      handle the complexities, so you can focus on what matters
                      most.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Package;
