import React from "react";
import "./priceCard.css";
// import Link from 'react-router-dom';
import { motion } from "framer-motion";
import bgImg from "../../assets/pricing-shape-1.png";
import { RiVerifiedBadgeFill } from "react-icons/ri";

const pricingPlans = [
  {
    title: "Basic Plan",
    duration: "Per Month",
    price: "$49",
    features: [
      "Mistakes To Avoid",
      "Your Startup",
      "Knew About Fonts",
      "Winning Metric for Your Startup",
    ],
  },
  {
    title: "Regular Plan",
    duration: "6 Month",
    price: "$69",
    features: [
      "Mistakes To Avoid",
      "Your Startup",
      "Knew About Fonts",
      "Winning Metric for Your Startup",
    ],
  },
  {
    title: "Premium Plan",
    duration: "Annual",
    price: "$99",
    features: [
      "Mistakes To Avoid",
      "Your Startup",
      "Knew About Fonts",
      "Winning Metric for Your Startup",
    ],
  },
];

const PriceCard = () => {
  const text_h5 = "Our Pricing";
  const text_h1 = "Lighting the Way to Quality Repairs";

  return (
    <div className="price-container pricing-section">
      <img
        src={bgImg}
        alt="Background"
        className="pricing-bg-img"
        aria-hidden="true"
      />
      <div className="section-title text-center">
        <div className="section-title__tagline-box">
          <h5 className="section-title__tagline green">
            {text_h5.split("").map((char, index) => (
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
          </h5>
        </div>
        <h2 className="section-title__title">
          {text_h1.split("").map((char, index) => (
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
        </h2>
      </div>
      <div className="pricing-row">
        {pricingPlans.map((plan, index) => (
          <div
            className="pricing-card bgc1 fade-in-center"
            key={index}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="pricing-header">
              <span>
                <h3>{plan.title}</h3>
                <p>{plan.duration}</p>
              </span>
              <span>
                <h2>{plan.price}</h2>
              </span>
            </div>
            <hr />
            <ul className="pricing-features">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <span className="check-icon">
                    {/* ✔ */}
                    <RiVerifiedBadgeFill />
                  </span>{" "}
                  {feature}
                </li>
              ))}
            </ul>
            <div className="pricing-button">
              <a to="/pricing" className="pricing-btn">
                Get Started
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriceCard;
