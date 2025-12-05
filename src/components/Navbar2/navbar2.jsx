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
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/logo-1.png";
import logo2 from "../../assets/logo-2.png";
import "./navbar2.css";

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

const Navbar2 = () => {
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
      <Navbar expand="lg" className="navbar2 bgc1 d-none d-lg-flex" fixed="top">
        <Container fluid>
          <Navbar.Brand href="/" className="d-flex align-items-center gap-2">
            <img src={logo} alt="Logo" width="150" height="40" />
          </Navbar.Brand>
          <Navbar.Collapse id="main-navbar"  className="justify-content-center">
            <Nav className="gap-3 " >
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
                  <Nav.Link  href={item.href} key={item.label}>
                    {item.label}
                  </Nav.Link>
                )
              )}
            </Nav>
          </Navbar.Collapse>
          <div className="d-flex align-items-center gap-3 icon-btn">
            <div
              className="rounded-circle border d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              <FontAwesomeIcon icon={faSearch} />
            </div>
            <Button
              className="px-5 py-4"
              style={{ background: "#2AB97E", border: "none" }}
            >
              Get A Quote
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* Mobile Navbar */}
      <Navbar expand="lg" className="navbar2 bgc1 d-lg-none px-3" fixed="top">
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
          <div className="d-flex align-items-center gap-3 icon-btn">
            <div
              className="rounded-circle border d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              <FontAwesomeIcon icon={faSearch} />
            </div>
            <Button
              className="px-5 py-4"
              style={{ background: "#2AB97E", border: "none" }}
            >
              Get A Quote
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
                  <Accordion.Item className="black-bgc" eventKey={String(idx)} key={item.label}>
                    <Accordion.Header className="black-bgc" onClick={() => handleAccordion(String(idx))}>
                      <div className="mobile-nav">
                        <span>{item.label}</span>
                        <span
                          className={`custom-icon${activeKey === String(idx) ? " open" : ""}`}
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
                  <Nav.Link className="mobile-nav" href={item.href} key={item.label}>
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

export default Navbar2;