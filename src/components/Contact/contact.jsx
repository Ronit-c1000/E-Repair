import React from "react";
import img1 from "../../assets/video-one-bg.jpg";
import "./contact.css";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import { PiHandHeart } from "react-icons/pi";
import { GrUserWorker } from "react-icons/gr";
import { RiUserSettingsLine } from "react-icons/ri";
import { TbStars } from "react-icons/tb";

const Contact = () => {
  const h6_text = "Contact With Us";
  const h1_text = "Choose Our Electric \nRepair Service because it's \n24/7";

  return (
    <div className="contact-section  pb-5" style={{ marginBottom: "100px" }}>
      <div className="contact-cards-container">
        {/* Card 1: Image */}
        <div className="contact-card contact-card-img no-padding-radius no-gap-right">
          <div className="image-with-icon">
            <img src={img1} alt="Contact" className="contact-img no-radius" />
            <div className="video-one__video-link">
              <a
                style={{ textDecoration: "none" }}
                href="https://www.youtube.com/watch?v=Get7rqXYrbQ"
                className="video-popup"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="video-one__video-icon">
                  <span className="fas fa-play"></span>
                  <i className="ripple"></i>
                  <i className="glow-ring"></i>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Card 2: Text */}
        <div className="contact-card  contact-card-text">
          <h6>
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
          <br />
          <h1>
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
          <br />
          <p>
            The wise man therefore always holds in these matters to this
            principle of selection. He rejects pleasures to secure other greater
            pleasures, or else he endures pains to avoid worse pains to the
            selection point.
          </p>
          <br />
          <p>
            But in certain circumstances and owing iodide pianissimos dulcimers
            qui. The wise man therefore always holds in these matters to this
            principle of selection.
          </p>
          <div className="contact-btn-group">
            <button className="btn btn-primary">Get a Quote</button>
            <button className="btn btn-outline-primary">Contact Us</button>
          </div>
        </div>
      </div>  

      <div className="contact-overlap-card">
        <div className="contact-overlap-item">
          <span className="behindIcon">
            <PiHandHeart />
          </span>
          <h1>
            <CountUp end={20} duration={2} enableScrollSpy scrollSpyOnce />+
          </h1>
          <h6>Years of experience</h6>
        </div>
        <div className="contact-overlap-separator"></div>
        <div className="contact-overlap-item">
          <span className="behindIcon">
            <GrUserWorker />
          </span>
          <h1>
            <CountUp end={360} duration={2} enableScrollSpy scrollSpyOnce />+
          </h1>
          <h6>Expert Team Member</h6>
        </div>
        <div className="contact-overlap-separator"></div>
        <div className="contact-overlap-item">
          <span className="behindIcon">
            <RiUserSettingsLine />
          </span>
          <h1>
            <CountUp end={800} duration={2} enableScrollSpy scrollSpyOnce/>+
          </h1>
          <h6>Project Completed</h6>
        </div>
        <div className="contact-overlap-separator"></div>
        <div className="contact-overlap-item">
          <span className="behindIcon">
            <TbStars />
          </span>
          <h1>
            <CountUp end={760} duration={2} enableScrollSpy scrollSpyOnce  />+
          </h1>
          <h6>Happy Customer</h6>
        </div>
      </div>
    </div>
  );
};

export default Contact;
