import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import contimg from "../../assets/barca.webp";
import mail from "../../assets/mail_icon.svg";
import call from "../../assets/call_icon.svg";
import location from "../../assets/location_icon.svg";

const Contact = () => {
  const form = useRef();
  const [popup, setPopup] = useState(null); // "success" | "error" | null

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_tpijzly", "template_qeuwp9g", form.current, {
        publicKey: "HmJ3m_2D9Qkeg3XQr",
      })
      .then(
        () => {
          setPopup("success");
          form.current.reset();

          // remove popup after 3 seconds
          setTimeout(() => setPopup(null), 3000);
        },
        (error) => {
          setPopup("error");

          // remove popup after 3 seconds
          setTimeout(() => setPopup(null), 3000);
          console.error("FAILED...", error.text);
        }
      );
  };

  return (
    <div id="contact" className="contact">
      {/* ✅ Popup Notification */}
      {popup === "success" && (
        <div className="popup success">🚀 Your message has been sent!</div>
      )}
      {popup === "error" && (
        <div className="popup error">😞 Failed to send message</div>
      )}

      <div className="contact-title">
        <h1> Get in touch </h1>
        <img src={contimg} alt="" className="contact-img" />
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1> Let's talk </h1>
          <p>
            I'm currently available to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail} alt="" /> <p> hardikmurudi79@gmail.com </p>
            </div>
            <div className="contact-detail">
              <img src={call} alt="" /> <p> (+91)-9867680964 </p>
            </div>
            <div className="contact-detail">
              <img src={location} alt="" /> <p> Mumbai, MH </p>
            </div>
          </div>
        </div>

        {/* ✅ EmailJS Form */}
        <form ref={form} onSubmit={sendEmail} className="contact-right">
          <label>Your Name</label>
          <input
            type="text"
            name="from_name"
            placeholder="Enter your name"
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="from_email"
            placeholder="Enter your email"
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            rows={8}
            placeholder="Enter your message"
            required
          ></textarea>

          <button type="submit" className="contact-submit">
            Submit now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
