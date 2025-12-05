import React from "react";
import "./navbar3.css";
import { Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { TfiEmail } from "react-icons/tfi";
import { FaXTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa6";

const Navbar3 = () => {
  return (
    <div
      className="yellow-bgc navbar3"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        // background: "#20684A",
        padding: "5px 30px",
      }}
    >
      <div className="navbar3-right">
        <ul className="nav-links social-icon">
          <li>
            <Link className="main-black" href="/about">
              <FaFacebookF />
            </Link>
          </li>
          <li>
            <Link href="/about">
              <FaXTwitter />
            </Link>
          </li>
          <li>
            <Link href="/services">
              <FaLinkedinIn />
            </Link>
          </li>
          <li>
            <Link href="/contact">
              <FaInstagram />
            </Link>
          </li>
        </ul>
        <span>Welcome to Our Car Repair Agency</span>
      </div>

      <div
        className="navbar3-left main-black"
        style={{ display: "flex", gap: "20px" }}
      >
        <span>
          {" "}
          <CiLocationOn /> 12 Green Road, 05 New York
        </span>
        {/* Horizontal separator line */}
        <span className="vertical-separator"
          style={{
            height: "20px",
            borderLeft: "1px solid #171717",
            margin: "0 10px",
          }}
        ></span>
        <span>
          <TfiEmail /> example@gmail.com
        </span>
      </div>
    </div>
  );
};

export default Navbar3;
