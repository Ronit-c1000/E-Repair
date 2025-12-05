import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";
import Btn1 from '../../components/common/Btns/Btn1'

import img1 from "../../assets/about-one-img-1.jpg";
import img2 from "../../assets/about-one-img-2.jpg";
import { PiCertificateThin } from "react-icons/pi";
import "./knowUs.css";

const KnowUs = () => {
  const text_h5 = "Get To Know Us";
  const text_h1 = "General Auto Repair & Car \nThis Maintenance Place";

  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  return (
    <div className="container-fluid px-4 py-4">
      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-6">
          <div className="row">
            <div className="col-6" data-aos="fade-right">
              <div className="shimmer-wrapper">
                <img
                  src={img1}
                  alt="img1"
                  className="img-fluid img-knowus-left shimmer-img"
                />
              </div>
            </div>
            <div className="col-6 position-relative" data-aos="fade-right">
              <div className="image2-wrapper">
                <div className="overlay-card">
                  <span className="overlay-icon">
                    <PiCertificateThin />
                  </span>
                  <span className="vertical-line"></span>
                  <h6 className="overlay-text">
                    We are certified Company since 1997
                  </h6>
                </div>
                <div className="shimmer-wrapper">
                  <img
                    src={img2}
                    alt="img2"
                    className="img-fluid img-knowus-right shimmer-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6" data-aos="fade-left">
          <div className="knowus-card">
            <h5 className="subtitle">
              {text_h5.split("").map((char, index) => (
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
            </h5>
            <h1 className="main-title">
              {text_h1.split("\n").map((line, lineIdx) => (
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
            <p>
              Established in 2013, M.S Electricals & Engineers has swiftly grown
              into a trusted name in the electrical and engineering industry.
              Backed by a team with deep-rooted expertise in heavy industrial
              systems, we deliver high-quality solutions across domestic,
              commercial, and industrial sectors..
            </p>
            <p>
              From precise home installations to large-scale power projects, our
              work reflects technical excellence, a safety-first approach, and a
              commitment to ensuring every solution is designed around the
              client’s comfort and requirements.
            </p>
            <p>
              We don’t just complete projects — we build trust, value, and
              lasting performance.
            </p>
            <Btn1>About Us More</Btn1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowUs;
