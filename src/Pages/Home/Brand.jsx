import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import image1 from "../../assets/Imagesnew/Brand/Fusion25.png"
import image2 from "../../assets/Imagesnew/Brand/parametricicon.png"
import image3 from "../../assets/Imagesnew/Brand/sar25.png"
import image4 from "../../assets/Imagesnew/Brand/Tikona25.png"
function Brand() {
  return (
    <div className="brand-section-5 section-padding">
      <div className="container">
        <h5 className="text-center pb-5">Trusted by the world’s best</h5>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 10,
            },
          }}
        >
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image1}
                alt="Client 1"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image2}
                alt="Client 2"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image3}
                alt="Client 3"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image4}
                alt="Client 4"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image1}
                alt="Client 5"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-img center">
              <img
                src={image2}
                alt="Client 6"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Brand;
