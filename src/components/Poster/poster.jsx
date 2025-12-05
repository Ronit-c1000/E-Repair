import React from "react";
import "./poster.css";
import posterImg from "../../assets/poster-1.png";
import { Link } from "react-router-dom";
import { FiPhoneCall } from "react-icons/fi";

const Poster = () => {
  return (
    <div
      className="cta-one__inner yellow-bgc"
      style={{
        visibility: "visible",
        animationDelay: "300ms",
        animationName: "fadeInUp",
      }}
    >
      <div className="cta-one__img">
        <img src={posterImg} alt="Call to Action" />
      </div>
      <div className="cta-one__content">
        <div className="section-title">
          <div className="section-title__tagline-box">
            <span className="poster-title">Get To Know Us</span>
          </div>
          <div className="section-title__title-box">
            <h6
              className="section-title__title"
              style={{fontSize: "2.5rem", lineHeight: "1.6"}}
            >
              Save Money With Specials <br />
              Discount Offer
            </h6>
          </div>
        </div>
        <p className="cta-one__text">
          Pleasures to secure other greater pleasures, or else he endures pains
          <br />
          to avoid worse pains to the selection circumstances
        </p>
        <div className="btn-link">
          <div className="poster-btn">
            <Link to="contact.html" className="poster-btn green-bg">
              Get Appointment
            </Link>
          </div>
          <div className=" make-call">
          <FiPhoneCall />
          <div><p>Make a call</p>
              <Link style={{textDecoration:'none', color:'#333'}} to="tel:00554755242">00 55 475 5242</Link></div>
              
          </div>
        </div>
      </div>
    </div>
  );
};

export default Poster;