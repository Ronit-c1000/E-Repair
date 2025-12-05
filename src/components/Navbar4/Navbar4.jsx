import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Offcanvas,
  Accordion,
  Button,
  NavDropdown,
} from "react-bootstrap";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IoMdMail, IoIosCall, IoLogoFacebook } from "react-icons/io";
import { FaXTwitter, FaPinterestP, FaInstagram } from "react-icons/fa6";
import { FiPhoneCall } from "react-icons/fi";

import { faSearch } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/logo-1.png";
import logo2 from "../../assets/logo-2.png";
import "./navbar4.css";

const menu = [
  {
    label: "Home",
    dropdown: [
      { label: "Home 1", href: "/" },
      { label: "Home 2", href: "/" },
    ],
  },
  { label: "About Us", href: "/about" },
  {
    label: "Pages",
    dropdown: [
      { label: "Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Services",
    dropdown: [
      { label: "Service", href: "/service" },
      { label: "Service Details", href: "/service/serviceDetails" },
      { label: "Electric Panel Repair", href: "/service/electric-panel-repair" },
      {label: 'Short Circuit Repair' , href: '/service/short-circuit-repair'},
      {label: 'Commercial Services' , href: '/service/commercial-services'},
      {label: 'Installing a Ceiling Fan' , href: '/service/installing-ceiling-fan'},
      {label: 'lighting-fixtures' , href: '/service/lighting-fixtures'},
      {label: 'Maintenance Service' , href: '/service/maintenance-service'},
    ],
  },
  {
    label: "Shop",
    dropdown: [
      { label: "Category 1", href: "/shop/category1" },
      { label: "Category 2", href: "/shop/category2" },
    ],
  },
  {
    label: "Blogs",
    dropdown: [
      { label: "Blog 1", href: "/blog/blog1" },
      { label: "Blog 2", href: "/blog/blog2" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const Navbar4 = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeKey, setActiveKey] = useState(null);

  // Desktop Dropdown Handler
  const handleDropdown = (dropdown, isOpen) => {
    setOpenDropdown(isOpen ? dropdown : null);
  };

  // Mobile Accordion Handler
  const handleAccordion = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  return (
    <>
      {/* Desktop Navbar */}
      <Navbar expand="lg" className="navbar4 d-none d-lg-flex" fixed="top">
        <Container fluid>
          <Navbar.Brand
            href="/"
            className="d-flex align-items-center gap-2 brand-logo1"
          >
            <img src={logo} alt="Logo" width="150" height="40" />
          </Navbar.Brand>
          <Navbar.Collapse id="main-navbar" className="justify-content-center">
            <Nav className="gap-3">
              {menu.map((item, idx) =>
                item.dropdown ? (
                  <NavDropdown
                    key={item.label}
                    title={item.label}
                    id={`${item.label.toLowerCase()}-dropdown`}
                    show={openDropdown === item.label}
                    onMouseEnter={() => handleDropdown(item.label, true)}
                    onMouseLeave={() => handleDropdown(item.label, false)}
                  >
                    {item.dropdown.map((sub) => (
                      <NavDropdown.Item href={sub.href} key={sub.label}>
                        {sub.label}
                      </NavDropdown.Item>
                    ))}
                  </NavDropdown>
                ) : (
                  <Nav.Link href={item.href} key={item.label}>
                    {item.label}
                  </Nav.Link>
                )
              )}
            </Nav>
          </Navbar.Collapse>
          <div className="d-flex align-items-center left-element gap-3">
            <div
              className="rounded-circle border d-flex align-items-center justify-content-center"
              style={{
                width: "50px",
                height: "50px",
                cursor: "pointer",
                transition: "0.3s",
                lineHeight: "-5px",
              }}
            >
              <FiPhoneCall />
            </div>
            <div>
              <div nav4-call-opt>
                <p className="make-a-call-label">Make a call</p>
                <h4 className="make-a-call-number">00 55 475 5242</h4>
              </div>
            </div>
            <Button
              className="px-5 py-4"
              style={{ background: "#2AB97E", border: "none" }}
            >
              GET APPOINTMENT{" "}
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* Mobile Navbar */}
      <Navbar expand="lg" className="navbar4 d-lg-none px-3" fixed="top">
        <Container fluid>
          <Navbar.Brand href="/" className="d-flex align-items-center gap-2">
            <img src={logo} alt="Logo" width="150" height="40" />
          </Navbar.Brand>
          <Button
            className="ms-auto"
            variant="outline-success"
            onClick={() => setShowOffcanvas(true)}
          >
            ☰
          </Button>
          <div className="d-flex align-items-center left-element gap-3">
            <div
              className="rounded-circle border d-flex align-items-center justify-content-center"
              style={{
                width: "50px",
                height: "50px",
                cursor: "pointer",
                transition: "0.3s",
                lineHeight: "-5px",
              }}
            >
              <FiPhoneCall />
            </div>
            <div>
              <div>
                <p className="make-a-call-label">Make a call</p>
                <h4 className="make-a-call-number">00 55 475 5242</h4>
              </div>
            </div>
            <Button
              className="px-5 py-4"
              style={{ background: "#2AB97E", border: "none" }}
            >
              GET APPOINTMENT{" "}
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* Offcanvas for Mobile */}
      <Offcanvas
        className="black-bgc mobile-navMenu"
        show={showOffcanvas}
        onHide={() => setShowOffcanvas(false)}
        placement="start"
      >
        <Offcanvas.Header
          style={{ color: "white" }}
          closeButton
          closeVariant="white"
        >
          <Offcanvas.Title>
            <img src={logo2} alt="Logo" width="150" height="40" />
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column gap-2">
            <Accordion activeKey={activeKey} onSelect={handleAccordion} flush>
              {menu.map((item, idx) =>
                item.dropdown ? (
                  <Accordion.Item
                    className="black-bgc"
                    eventKey={String(idx)}
                    key={item.label}
                  >
                    <Accordion.Header
                      className="black-bgc"
                      onClick={() => handleAccordion(String(idx))}
                    >
                      <div className="mobile-nav">
                        <span>{item.label}</span>
                        <span
                          className={`custom-icon${
                            activeKey === String(idx) ? " open" : ""
                          }`}
                        >
                          <MdKeyboardArrowRight />
                        </span>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <Nav className="flex-column black-bgc dropdown-opt">
                        {item.dropdown.map((sub) => (
                          <Nav.Link href={sub.href} key={sub.label}>
                            {sub.label}
                          </Nav.Link>
                        ))}
                      </Nav>
                    </Accordion.Body>
                  </Accordion.Item>
                ) : (
                  <Nav.Link
                    className="mobile-nav"
                    href={item.href}
                    key={item.label}
                  >
                    {item.label}
                  </Nav.Link>
                )
              )}
            </Accordion>
          </Nav>
          <div className="mobile-icons">
            <span>
              <IoMdMail /> sample@mail.com
            </span>
            <span>
              <IoIosCall /> 1000100010
            </span>
            <div className="contacts-logo">
              <FaXTwitter /> <FaPinterestP />
              <IoLogoFacebook />
              <FaInstagram />
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Navbar4;
