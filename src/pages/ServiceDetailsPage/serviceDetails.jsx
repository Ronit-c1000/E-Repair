import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./serviceDetails.css";
import cardImg1 from "../../assets/service-details-img-box-img-1.jpg";
import cardImg2 from "../../assets/service-details-img-box-img-2.jpg";

// service data images
import servicImg1 from '../../assets/service-details-img-1.jpg'
import servicImg2 from '../../assets/service-details-img-2.jpg'
import servicImg3 from '../../assets/service-details-img-3.jpg'
import servicImg4 from '../../assets/service-details-img-4.jpg'
import servicImg5 from '../../assets/service-details-img-6.jpg'
import servicImg6 from '../../assets/video-one-bg.jpg'

// icon
import { GrUserWorker } from "react-icons/gr";
import { TbSettingsBolt } from "react-icons/tb";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import { CiLocationOn } from "react-icons/ci";

// Service detail data
const serviceDetailsData = [
  {
    slug: "electric-panel-repair",
    title: "Electric Panel Repair",
    serviceImg: servicImg6,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  },
  {
    slug: 'short-circuit-repair',
    title: "Short Circuit Repair",
    serviceImg: servicImg1,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  },
  {
    slug: 'commercial-services',
    title: "Commercial Services",
    serviceImg: servicImg2,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  },
  {
    slug: 'installing-ceiling-fan',
    title: "Installing a Ceiling Fan",
    serviceImg: servicImg3,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  },
  {
    slug: 'lighting-fixtures',
    title: "Lighting & Fixtures",
    serviceImg: servicImg4,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  },
  {
    slug: 'maintenance-service',
    title: "Maintenance Service",
    serviceImg: servicImg5,
    info1: `Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa`,
    info2: `Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            laborer et dolore magna aliqua. Out enigma ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute inure dolor in the reprehenderit in voluptate
            velit esse cillum dolore eu fugiat null pariatur. Excepteur snit
            occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.`
  }
];

const servicePoints = [
  "It is a long established fact that a reader will be distracted by the readable",
  "Distracted by the readable content of a page when looking at its layout",
  "Content of a page when looking at its layout toile point",
  "Reader will be distracted by the readable content of a page when looking"
];

const serviceDetails = () => {

    const { slug } = useParams();
  const navigate = useNavigate();

  // Find the index of the service matching the slug, default to 0 if not found
  const initialIndex = serviceDetailsData.findIndex(s => s.slug === slug);
  const [activeIndex, setActiveIndex] = useState(initialIndex >= 0 ? initialIndex : 0);

  // When activeIndex changes, update the URL
  const handleServiceClick = (idx) => {
    setActiveIndex(idx);
    navigate(`/service/${serviceDetailsData[idx].slug}`);
  };

  const activeService = serviceDetailsData[activeIndex];

  return (
    <div className="service-details-container">
      <div className="left-details">
        <div className="detail-img">
          <img src={activeService.serviceImg} alt={activeService.title} />
          <h1>{activeService.title}</h1>
          <p style={{ fontSize: "18px" }}>{activeService.info1}</p>
          <p className="grey">{activeService.info2}</p>
          <div className="detail-points">
            <ul>
              {servicePoints.map((point, idx) => (
                <li key={idx}>
                  <div>
                    <FaArrowRight />
                    <p>{point}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="detail-card">
          <div className="detail-card1">
            <div className="detail-card-img">
              <img src={cardImg1} alt="service" />
            </div>
            <span>
              <GrUserWorker />
              <h3>Quality Full Work</h3>
            </span>
            <p className="grey">
              Duis acute arura dolor in reprehenderit in voluptate velit esse
              cillum dolore Velit esse quam nihil molestiae thos consequatur,
              Velia ease chillum dolore
            </p>
          </div>
          <div className="detail-card2">
            <div className="detail-card-img">
              <img src={cardImg2} alt="service" />
            </div>
            <span>
              <TbSettingsBolt />
              <h3>Quality Full Work</h3>
            </span>
            <p className="grey">
              Duis acute arura dolor in reprehenderit in voluptate velit esse
              cillum dolore Velit esse quam nihil molestiae thos consequatur,
              Velia ease chillum dolore
            </p>
          </div>
        </div>
      </div>
      <div className="right-details bgc1">
        <div className="right-details-link">
          <h3>Our Service</h3>
          <ul>
            {serviceDetailsData.map((service, idx) => (
              <li
                key={service.title}
                className={`detail-link${activeIndex === idx ? " active" : ""}`}
                onClick={() => handleServiceClick(idx)}
                style={{ cursor: "pointer" }}
              >
                <span>
                  <Link tabIndex={-1}>
                    {service.title}
                    <FaArrowRight />
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="right-details-co">
          <h3>Get Started Today</h3>
          <p className="grey">
            Pianissimos of dulcimers qui therefore always holds in these matters
            to this principle
          </p>
          <ul>
            <li>
              <div>
                <FiPhoneCall />
              </div>
              <p>
                <Link to="tel:585858575084">+58 585 857 5084</Link>
              </p>
            </li>
            <li>
              <div>
                <TfiEmail />
              </div>
              <p>
                <Link to="mailto:example@gmail.com">example@gmail.com</Link>
              </p>
            </li>
            <li>
              <div>
                <CiLocationOn />
              </div>
              <p>
                4517 Washington Ave. Manchester <br /> Kentucky 39495
              </p>
            </li>
          </ul>
          <button
            type="submit"
            to="/contact"
            className="thm-btn yellow-bgc main-black contact-three__btn hover-button"
          >
            GET IN TOUCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default serviceDetails;
export { serviceDetailsData };