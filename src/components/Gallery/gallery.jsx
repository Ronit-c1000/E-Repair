import React from "react";
import "./gallery.css";
import img1 from "../../assets/project-1.jpg";
import img2 from "../../assets/project-2.jpg";
import img3 from "../../assets/project-3.jpg";
import img4 from "../../assets/project-4.jpg";
import img5 from "../../assets/project-5.jpg";
import img6 from "../../assets/project-6.jpg";

import { motion } from "framer-motion";

// icon
import { FaArrowRight } from "react-icons/fa6";

const gallery = () => {
  const text = "Your Brightest";
  const text2 = "Choice in Repairs";

  return (
    <div className="gallery-sec">
      <div className="gallery">
        <div className="gallery-head">
          <div className="head-text">
            <h6>OUR GALLERY </h6>
            <h1
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div>
                {text.split("").map((char, index) => (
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
              <div>
                {text2.split("").map((char, index) => (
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
            </h1>
          </div>
          <button>ALL GALLERY</button>
        </div>
      </div>
      <div className="gallery">
        <div className="gallery-images">
          <div className="gallery-image img1" data-aos="fade-right">
            <img src={img1} alt="Project 1" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
          <div className="gallery-image img2" data-aos="fade-up">
            <img src={img2} alt="Project 2" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
          <div className="gallery-image img3" data-aos="fade-left">
            <img src={img3} alt="Project 3" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
          <div className="gallery-image img4" data-aos="fade-right">
            <img src={img4} alt="Project 4" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
          <div className="gallery-image img5" data-aos="fade-up">
            <img src={img5} alt="Project 5" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
          <div className="gallery-image img6" data-aos="fade-left">
            <img src={img6} alt="Project 6" />
            <div className="imgIcon">
              <FaArrowRight />
            </div>
            <div className="imgText">
              <h6>Express Electric</h6>
              <h2>debris stuck in the outdoor</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default gallery;
