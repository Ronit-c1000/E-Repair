import React from "react";
import "./blogsNews.css";
import { motion } from "framer-motion";
import blog1 from "../../assets/blog-1.jpg";
import blog2 from "../../assets/blog-2.jpg";
import blog3 from "../../assets/blog-3.jpg";

import { FaRegUserCircle } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";

 const blogPosts = [
    {
      img: blog1,
      title: "Elase They Endures Pains to Avoid The Worse Pains Taken",
      dateDay: 12,
      dateMonth: "Nov",
    },
    {
      img: blog2,
      title: "Regular maintenance cleaning or replacing air filters",
      dateDay: 12,
      dateMonth: "Nov",
    },
    {
      img: blog3,
      title: "Water leakage can be due to a clogged drain line",
      dateDay: 12,
      dateMonth: "Nov",
    },
  ];
const BlogsNews = () => {

   const text_h5 = "blog & News";
  const text_h2 ='Your Brightest Choice \nin Repair'

  return (
    <section className="blog-one">
      <div className=" blog-container">
        <div className="blog-one__top">
          <div className="section-title text-left">
            <div className="section-title__tagline-box">
              <h5 className="section-title__tagline green">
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
            </div>
            <div className="section-title-box sec-title-animation animation-style2">
              <h2
                className="section-title__title title-animation"
                style={{ perspective: "400px" }}
              >
                 {text_h2.split("\n").map((line, lineIdx) => (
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
              </h2>
            </div>
          </div>
          <div className="blog-one__btn-box">
            <a href="blog.html" className="blog-one__btn thm-btn">
              View all Blog
            </a>
          </div>
        </div>

        <div className="row">
          {blogPosts.map(({ img, title, dateDay, dateMonth }, index) => (
            <div
              key={index}
              className="col-xl-4 col-lg-4 wow fadeInUp animated"
              style={{
                visibility: "visible",
                animationDelay: `${100 * (index + 1)}ms`,
                animationName: "fadeInUp",
              }}
            >
              <div className="blog-one__single">
                <div className="blog-one__img-box">
                  <div className="blog-one__img">
                    <img src={img} alt={title} />
                    <a href="blog-details.html" className="blog-one__link">
                      <span className="sr-only"></span>
                    </a>
                  </div>
                  <div className="blog-one__date yellow-bgc main-black">
                    <p>
                      {dateDay}
                      <br />
                      {dateMonth}
                    </p>
                  </div>
                  <div className="blog-one__user green-bg">
                    <p>
                      <span className="icon-user">
                        {" "}
                        <FaRegUserCircle />
                      </span>{" "}
                      By Admin
                    </p>
                  </div>
                </div>
                <div className="blog-one__content">
                  <h3 className="blog-one__title">
                    <a href="blog-details.html">{title}</a>
                  </h3>
                  <a
                    href="blog-details.html"
                    className="services-two__learn-more main-black"
                  >
                    Learn More <span className="icon-arrow-right green"><FaArrowRight /></span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogsNews;
