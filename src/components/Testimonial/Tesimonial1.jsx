import React from "react";
import "./Tesimonial1.css";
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

// Duplicate testimonials until at least 4 slides exist
const extendedTestimonials = [...testimonials];
while (extendedTestimonials.length < 4) {
  extendedTestimonials.push(...testimonials);
}

const Tesimonial1 = () => {
  return (
    <div className="testimonial-main">
      <div className="testimonial-slider1">
        <Swiper
          spaceBetween={40}
          loop={true}
          autoplay={{ delay: 4000 }}
          modules={[Autoplay]}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            992: { slidesPerView: 2 },
          }}
        >
          {extendedTestimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial1-card">
                <img
                  src={testimonial.img}
                  alt="Owner"
                  className="testimonial1-img"
                />
                <div className="testimonial1-content">
                  <p className="text-muted">{testimonial.text}</p>
                  <h5>{testimonial.name}</h5>
                  <h6>{testimonial.title}</h6>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Tesimonial1;
