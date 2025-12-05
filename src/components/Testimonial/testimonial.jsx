import React from "react";
import "./testimonial.css";
import img1 from "../../assets/testimonial-1.jpg";
import img2 from "../../assets/testimonial-2.jpg";
import brand_1 from "../../assets/brand-1.png";
import brand_2 from "../../assets/brand-2.png";
import brand_3 from "../../assets/brand-3.png";
import brand_4 from "../../assets/brand-4.png";
import brand_5 from "../../assets/brand-5.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    img: img1,
    name: "What Our Clients Say",
    title: "Co-founder",
    text: `“Adipiscing elit, sed do eiusmod tempor incididunt ut labored etos dolore magna aliquant. Ut enim ad minim veniam nostrud exercitation ullamco laboris nisi ut aliquip`,
  },
  {
    img: img2,
    name: "What Our Clients Say",
    title: "Manager",
    text: `“Adipiscing elit, sed do eiusmod tempor incididunt ut labored etos dolore magna aliquant. Ut enim ad minim veniam nostrud exercitation ullamco laboris nisi ut aliquip`,
  },
];

const Testimonial = () => {
  const extendedTestimonials =
    testimonials.length <= 2
      ? [...testimonials, ...testimonials]
      : testimonials;

  const brandImages = [brand_1, brand_2, brand_3, brand_4, brand_5];
  const extendedImages =
    brandImages.length <= 5 ? [...brandImages, ...brandImages] : brandImages;

  return (
    <div className="testimonial-swiper-container bgc1">
      <Swiper
        spaceBetween={40}
        loop={true}
        autoplay={{ delay: 3000 }}
        modules={[Autoplay]}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 1,
          },
          992: {
            slidesPerView: 2,
          },
        }}
      >
        {extendedTestimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-card">
              <img
                src={testimonial.img}
                alt="Owner"
                className="testimonial-img"
              />
              <div className="testimonial-content">
                <p className="text-muted">{testimonial.text}</p>
                <h5>{testimonial.name}</h5>
                <h6>{testimonial.title}</h6>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="testimonial-slide-2">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{ delay: 3000 }}
          spaceBetween={20}
          grabCursor={true}
          style={{ maxWidth: "1200px", margin: "0 auto" }}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            600: {
              slidesPerView: 1,
            },
            991: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 5,
            },
          }}
        >
          {extendedImages.map((img, index) => (
            <SwiperSlide key={index} className="slider2-main-brand">
              <img
                style={{ height: "50px"}}
                src={img}
                alt={`Brand ${index + 1}`}
                className="slider-brand-name"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
