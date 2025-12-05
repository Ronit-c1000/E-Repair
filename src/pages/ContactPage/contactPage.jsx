import React from "react";
import "./contactPage.css";
import {useState} from "react";
// import CommonBanner from "../../components/CommonBanner/commonBanner";

// icons
import { FiPhoneCall } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import { CiLocationOn } from "react-icons/ci";

const Contact = () => {

    const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

    const handleSubmit = (e) => {
    e.preventDefault();
    // You can add your form submission logic here
    alert("Message sent!");
    setForm({
      name: "",
      email: "",
      number: "",
      company: "",
      message: "",
    });
  };

  return (
    <>
      <section style={{ marginTop: "60px" }} className="contact-two">
        <div className="container">
          <div className="contact-two-row">
            <div className="contact-two-col">
              <div className="contact-two__single bgc1">
                <div className="contact-two__icon main-black">
                  <FiPhoneCall />
                </div>
                <p>Contact Us</p>
                <h3>
                  <a href="tel:558270575405">+55 827 057 5405</a>
                </h3>
              </div>
            </div>
            <div className="contact-two-col">
              <div className="contact-two__single  bgc1">
                <div className="contact-two__icon main-black">
                  <TfiEmail />
                </div>
                <p>Mail Us</p>
                <h3>
                  <a href="mailto:example@gmail.com">example@gmail.com</a>
                </h3>
              </div>
            </div>
            <div className="contact-two-col">
              <div className="contact-two__single  bgc1">
                <div className="contact-two__icon main-black ">
                  <CiLocationOn />
                </div>
                <p>Our Office Location</p>
                <h3>12 Green Road 05 New York</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-three bg-black">
        <div className="container">
          <div className="contact-three__inner">
            <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: "0" }}>
              <div className="col-xl-6" style={{ flex: "1 1 50%", minWidth: 300, padding: 0 }}>
                <div className="contact-three__left">
                  <iframe
                    title="Google Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4562.753041141002!2d-118.80123790098536!3d34.152323469614075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e82469c2162619%3A0xba03efb7998eef6d!2sCostco+Wholesale!5e0!3m2!1sbn!2sbd!4v1562518641290!5m2!1sbn!2sbd"
                    className="google-map__one"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{
                      border: 0,
                      width: "100%",
                      minHeight: 400,
                      borderRadius: "16px",
                    }}
                  ></iframe>
                </div>
              </div>
              <div className="col-xl-6" style={{ flex: "1 1 50%", minWidth: 300, padding: 0 }}>
                <div className="contact-three__right bg-black">
                  <h3 className="contact-three__form-title">Get A Free Quote</h3>
                  <form
                    className="contact-three__form"
                    onSubmit={handleSubmit}
                    autoComplete="off"
                  >
                    <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: "0" }}>
                      <div className="col-xl-6 col-lg-6" style={{ flex: "1 1 50%", padding: "0 8px 16px 0" }}>
                        <div className="contact-three__input-box">
                          <input
                          className=" black-bgc"
                            type="text"
                            name="name"
                            placeholder="Your name"
                            required
                            value={form.name}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6" style={{ flex: "1 1 50%", padding: "0 0 16px 8px" }}>
                        <div className="contact-three__input-box">
                          <input
                          className=" black-bgc"
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                            value={form.email}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6" style={{ flex: "1 1 50%", padding: "0 8px 16px 0" }}>
                        <div className="contact-three__input-box">
                          <input
                          className=" black-bgc"
                            type="number"
                            name="number"
                            placeholder="Mobile"
                            value={form.number}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6" style={{ flex: "1 1 50%", padding: "0 0 16px 8px" }}>
                        <div className="contact-three__input-box">
                          <input
                          className=" black-bgc"
                            type="text"
                            name="company"
                            placeholder="Company"
                            value={form.company}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-xl-12" style={{ flex: "1 1 100%", padding: "0" }}>
                        <div className="contact-three__input-box text-message-box">
                          <textarea 
                          style={{ height: "150px" }}
                          className=" black-bgc"
                            name="message"
                            placeholder="Message"
                            value={form.message}
                            onChange={handleChange}
                          ></textarea>
                        </div>
                        <div className="contact-three__btn-box">
                          <button
                            type="submit"
                            className="thm-btn yellow-bgc main-black contact-three__btn hover-button"
                          >
                            send a message
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                  <p className="ajax-response mb-0"></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
