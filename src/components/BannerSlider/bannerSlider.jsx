import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./bannerSlider.css";
import { motion, AnimatePresence } from "framer-motion";

// images
import bgImg1 from "../../assets/slider-1-1.jpg";
import bgImg2 from "../../assets/slider-1-2.jpg";
import bgImg3 from "../../assets/slider-1-3.jpg";
import img1 from "../../assets/main-slider-img-1-1.png";
import img2 from "../../assets/main-slider-img-1-2.png";
import img3 from "../../assets/main-slider-img-1-3.png";

const images = [bgImg1, bgImg2, bgImg3];
const imgSlides = [img1, img2, img3];

function BannerSlider() {
  const [imgIndex, setImgIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % imgSlides.length);
      setBgIndex((prev) => (prev + 1) % images.length);
      setAnimationKey((prev) => prev + 1);
      AOS.refresh();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="mainBanner-container">
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Banner Head */}
        <div className="mainBannerHead" key={animationKey}>
          <p className="bannerHead" data-aos="fade-right">
            Service Company
            <div className="empty-line green-bg"></div>
          </p>
          
          <h2 data-aos="fade-left">
            Bright Solutions <br />
            for Dark Problems
            <div className="underLine green-bg"></div>
          </h2>
          <p className="bannerText" data-aos="fade-right">
            We have been operating for over a decade, providing top-notch <br />
            services to our clients
          </p>
          <button className="yellow-bgc banner-btn"  data-aos="fade-up">
            LEARN MORE
          </button>
        </div>

        {/* Main Image */}
        <div className="mainImg">
          <AnimatePresence mode="wait">
            <motion.img
              key={imgSlides[imgIndex]}
              src={imgSlides[imgIndex]}
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 200, opacity: 0 }}
              transition={{ duration: 1 }}
              style={{
                position: "absolute",
                width: "500px",
                height: "auto",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 25,
              }}
              alt="main"
            />
          </AnimatePresence>
        </div>

        {/* Background and Boxes */}
        <div className="blackBg"></div>
        <div className="box-container">
          <div className="boxred" key={`red-${animationKey}`} data-aos="fade-right">
            <div className="firstLine"></div>
          </div>
          <div className="boxblue" key={`blue-${animationKey}`} data-aos="fade-down-left">
            <div className="secondLine"></div>
          </div>
          <div className="boxgreen" key={`green-${animationKey}`} data-aos="fade-left">
            <div className="thirdLine"></div>
          </div>
        </div>

        {/* Background Slideshow */}
        <AnimatePresence>
          <motion.img
            key={images[bgIndex]}
            src={images[bgIndex]}
            alt="slideshow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        </AnimatePresence>
      </div>
    </section>
  );
}

export default BannerSlider;