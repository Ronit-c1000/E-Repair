import React from 'react';
import './footer.css';
import footerShape from '../../assets/logo-2.png';
import footerbg from '../../assets/footer-1.png';
import { Link } from 'react-router-dom';

// icons
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="site-footer">
    <div className="site-footer-bg-extend"></div>
      <div className="site-footer__shape-1">
        <img src={footerbg} alt="Footer" />
      </div>
      <div className="footer-footer-container">
        <div className="row ">
          {/* Logo & About */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="footer-widget__column">
              <div className="footer-widget__logo">
                <a href="/"><img src={footerShape} alt="Logo" /></a>
              </div>
              <p className="footer-widget__about-text">
                Secure other greater pleasures, or else he endures<br />
                pains to avoid worse pains to the selection point.<br />
                But in certain circumstances
              </p>
              <div className="site-footer__social">
                <Link to="#"><FaFacebookF /></Link>
                <Link to="#"><FaXTwitter /></Link>
                <Link to="#"><FaLinkedinIn /></Link>
                <Link to="#"><FaInstagram /></Link>
              </div>
            </div>
          </div>

          {/* Our Company */}
          <div className="col-xl-2 col-lg-6 col-md-6">
            <div className="footer-widget__column footer-widget__usefull-link">
              <div className="footer-widget__title-box">
                <h3 className="footer-widget__title">Our Company</h3>
              </div>
              <ul className="footer-widget__link list-unstyled">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Our Service */}
          <div className="col-xl-3 col-lg-6 col-md-6">
            <div className="footer-widget__column footer-widget__services">
              <div className="footer-widget__title-box">
                <h3 className="footer-widget__title">Our Service</h3>
              </div>
              <ul className="footer-widget__link list-unstyled">
                <li><Link to="/electric-panel-repair">Electric Repair</Link></li>
                <li><Link to="/lighting-fixtures">Lighting & Fixture</Link></li>
                <li><Link to="/maintenance-service">European Lard Station</Link></li>
                <li><Link to="/maintenance-service">Electric Maintenance</Link></li>
                <li><Link to="/installing-ceiling-fan">Cooling Service</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div className="col-xl-3 col-lg-6 col-md-6">
            <div className="footer-widget__column footer-widget__contact">
              <div className="footer-widget__title-box">
                <h3 className="footer-widget__title">Contact us</h3>
              </div>
              <ul className="footer-widget__contact-list list-unstyled">
                <li>
                  <h3>Address</h3>
                  <div className="content">
                    <p>2972 Westheimer Rd. Santa <br />Ana, Illinois 8548</p>
                  </div>
                </li>
                <li>
                  <h3>Contact</h3>
                  <div className="content">
                    <p><a href="tel:8528525285505">+85 2852 5285 505</a></p>
                    <p><a href="mailto:example@gmail.com">example@gmail.com</a></p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="footer-footer-container">
          <div className="site-footer__bottom-inner">
            <p className="site-footer__bottom-text">Copyright 2024. All rights reserved</p>
            <ul className="list-unstyled site-footer__bottom-menu">
              <li><Link to="/contact">Support</Link></li>
              <li><Link to="/about">Terms and Condition</Link></li>
              <li><Link to="/about">Privacy and Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;