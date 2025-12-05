import React from "react";
import "./navbar.css";
import {Link} from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { TfiEmail } from "react-icons/tfi";
import { FaXTwitter,FaLinkedinIn,FaInstagram } from "react-icons/fa6";

const Navbar = () => {
  return (
    <div
      className="navbar1"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#20684A",
        padding: "5px 30px"
      }}
    >
      <div className="navbar1-left" style={{ display: "flex", gap: "20px", color: "#fff" }}>
        <span>
         <TfiEmail /> example@gmail.com
        </span>
        {/* Horizontal separator line */}
        <span style={{ height: "20px", borderLeft: "1px solid #ccc", margin: "0 10px" }}></span>
        <span> <CiLocationOn /> 12 Green Road, 05 New York</span>
      </div>
     <div className="navbar1-right">
  <ul className="nav-links social-icons">
    <li><Link href="/about"><FaFacebookF /></Link></li>
    <li><Link href="/about"><FaXTwitter /></Link></li>
    <li><Link href="/services"><FaLinkedinIn /></Link></li>
    <li><Link href="/contact"><FaInstagram /></Link></li>
  </ul>
</div>
    </div>
  );
};

export default Navbar;