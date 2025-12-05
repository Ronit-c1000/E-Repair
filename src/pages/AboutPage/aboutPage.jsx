import React from "react";
import "./aboutPage.css";
import KnowUs from "../../components/knowUs/knowUs";
import Testimonial from '../../components/Testimonial/testimonial';
import { motion } from "framer-motion";

const aboutPage = () => {
  const visionHead = "Vision";
  const missionHead = "Mission";

  return (<>
     <div className="about-us">
      <KnowUs />
      <div className="about-contanit">
        <div className="about-col-1">
        <h6 className="green">
          {visionHead.split("").map((char, index) => (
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
        <p>
          To be a trusted partner and leading provider of innovative, safe, and
          energy-efficient electrical solutions across Maharashtra — delivering
          client-focused services that ensure convenience, reliability, and
          exceed expectations.
        </p>
      </div>
      <div className="about-col-2">
        <h6 className="green">
          {missionHead.split("").map((char, index) => (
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
        <p>
          At M.S Electricals & Engineers, our mission is to deliver dependable,
          high-quality electrical and engineering solutions through expert
          execution and a skilled workforce. We strive to build long-term
          partnerships across sectors by consistently exceeding client
          expectations, while using our work to contribute to a safer, smarter,
          and more sustainable future.
        </p>
      </div>
      </div>
      <Testimonial/>
    </div>
  </>
   
  );
};

export default aboutPage;
