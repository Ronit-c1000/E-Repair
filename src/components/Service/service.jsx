import React from "react";
import { SiSocketdotio } from "react-icons/si";
import "./service.css";
import bgShape from "../../assets/servicesBg-1.png";
import { motion } from "framer-motion";

// icons
import { GiElectricalResistance } from "react-icons/gi";
import { PiLampPendantThin } from "react-icons/pi";
import { LuAntenna } from "react-icons/lu";
import { LiaSkullCrossbonesSolid } from "react-icons/lia";
import { GiAutoRepair } from "react-icons/gi";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

const services = [
  {
    icon: <GiElectricalResistance />,
    type: "Service Type 1",
    title: "Electric Repair",
    link: "/service/electric-panel-repair",
  },
  {
    icon: <PiLampPendantThin />,
    type: "Service Type 2",
    title: "Lighting & Fixtures",
    link: "/service/lighting-fixtures",
  },
  {
    icon: <LuAntenna />,
    type: "Service Type 3",
    title: "Maintenance Service",
    link: "/service/maintenance-service",
  },
];

const service = () => {
  const h6_text = "Our Services";
  const h1_text = " Current Solutions for Your  \nModern Problems";

  return (
    <section className="services-two services-page">
      <div className="services-two__shape-1">
        <img src={bgShape} alt="Shape Background" />
      </div>
      <div className="container">
        <div className="service-page-header">
          <h6 className="green">
            {h6_text.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.09 }}
                viewport={{ once: true, amount: 0.7 }}
                style={{
                  display: "inline-block",
                  whiteSpace: "pre",
                }}
                dangerouslySetInnerHTML={{ __html: char }}
              ></motion.span>
            ))}
          </h6>
          <h1 className="main-black">
            {h1_text.split("\n").map((line, lineIdx) => (
              <div key={lineIdx}>
                {line.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    viewport={{ once: true, amount: 0.7 }}
                    style={{
                      display: "inline-block",
                      whiteSpace: "pre",
                    }}
                    dangerouslySetInnerHTML={{ __html: char }}
                  ></motion.span>
                ))}
              </div>
            ))}
          </h1>
        </div>
        <div className="row">
          {services.map((service, index) => (
            <div
              key={index}
              className={`col-xl-4 col-lg-6 service-col fade-in delay-${index}`}
            >
              <div className="service-card-wrapper">
                <div className="services-two__icon bgc1">{service.icon}</div>
                <div className="services-two__single b">
                  <p className="green services-two__sub-title">
                    {service.type}
                  </p>
                  <h3 className="services-two__title">
                    <Link to={service.link}>{service.title}</Link>
                  </h3>
                  <p className="services-two__text">
                    The wise man therefore always desi holds in these matters
                    electri to this of principle selection
                  </p>
                  <Link
                    to={service.link}
                    className="services-two__learn-more main-black"
                  >
                    Learn More
                    <span className="icon-arrow-right green">
                      <FaArrowRight />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default service;
