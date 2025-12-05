import React from "react";
import bgcImg from "../../assets/page-header-shape-1.png";
import img from "../../assets/page-header-img-1.png";
import './commonBanner.css';
import { Link, useLocation } from "react-router-dom";
import { serviceDetailsData } from "../../pages/ServiceDetailsPage/serviceDetails.jsx";

const CommonBanner = () => {
  const location = useLocation();
  const pathParts = location.pathname.split('/').filter(Boolean);

  // Determine breadcrumb items
  let breadcrumbs = [
    { name: "Home", to: "/" }
  ];

  if (pathParts[0] === "service") {
    breadcrumbs.push({ name: "Service", to: "/service" });

    // If on a detail page, find the service title
    if (pathParts[1]) {
      const service = serviceDetailsData.find(
        s => s.slug === pathParts[1]
      );
      if (service) {
        breadcrumbs.push({ name: service.title });
      } else {
        // fallback to slug if not found
        breadcrumbs.push({ name: pathParts[1].replace(/-/g, " ") });
      }
    }
  } else if (pathParts[0]) {
    // For other pages
    breadcrumbs.push({ name: pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1) });
  }

  return (
    <>
      <section style={{ margin: "0px" }} className="page-header bgc1">
        <div className="page-header__flex">
          <div className="page-header__left">
            <div className="page-header__shape-1 animate-x">
              <img className="com-img" src={bgcImg} alt="Shape" />
            </div>
            <div className="page-header__overlay-content">
              <h3>
                {breadcrumbs[breadcrumbs.length - 1].name}
              </h3>
              <div className="thm-breadcrumb__inner">
                <ul className="thm-breadcrumb list-unstyled">
                  {breadcrumbs.map((crumb, idx) => (
                    <li key={idx}>
                      {crumb.to ? (
                        <Link className={idx === 0 ? "homeLi" : ""} to={crumb.to}>
                          {crumb.name}
                        </Link>
                      ) : (
                        crumb.name
                      )}
                      {idx < breadcrumbs.length - 1 && (
                        <span className="icon-angle-right green">{" >"}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          {/* Right: Main Image */}
          <div className="page-header__right animate-y">
            <img src={img} alt="Contact" />
          </div>
        </div>
      </section>
    </>
  );
};

export default CommonBanner;