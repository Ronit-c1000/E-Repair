import "./detailCard.css";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { MdOutlinePriceCheck, MdHomeRepairService } from "react-icons/md";
import { AiOutlineSafetyCertificate } from "react-icons/ai";

const services = [
  {
    icon: <MdOutlinePriceCheck size={40} />,
    title: "Affordable Price",
    link: "/pricing",
    description:
      "The wise man therefore always holds in these matters to this principle of",
  },
  {
    icon: <AiOutlineSafetyCertificate size={40} />,
    title: "100% Guarantee",
    link: "/about",
    description:
      "The wise man therefore always holds in these matters to this principle of",
  },
  {
    icon: <MdHomeRepairService size={40} />,
    title: "24/7 Our Service",
    link: "/contact",
    description:
      "The wise man therefore always holds in these matters to this principle of",
  },
];

const DetailCard = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="services-one" data-aos="fade-up">
      <ul className="services-one__service-list bgc1">
        {services.map((service, index) => {
          let animation = "";
          if (index === 0) animation = "fade-right";
          else if (index === 1) animation = "fade-up";
          else if (index === 2) animation = "fade-left";

          return (
            <li
              key={index}
              className={`services-one__item bgc1 delay-${index + 1}`}
              data-aos={animation}
            >
              <div className="services-one__single">
                <div className="services-one__icon">{service.icon}</div>
                <h3 className="services-one__title">
                  <a href={service.link}>{service.title}</a>
                </h3>
                <p className="services-one__text">{service.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default DetailCard;
