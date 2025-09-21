import React from "react";
import "./Footer.css";
import footerlogo from "../../assets/hlogo.jpg";
import user1icon from "../../assets/user_icon.svg";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={footerlogo} alt="" className="footer-h" />
          <p>
            {" "}
            I’m a frontend developer from India, currently in my final year of
            Computer Engineering. I’ve built projects with React.js and gained
            industry experience through my internship at W.E.-Matter.
          </p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user1icon} alt="" className="user-i" />
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div className="footber-bottom-left">
          <p> © 2025 Hardik Murudi. All rights reserved. </p>
        </div>
        <div className="footer-bottom-right">
          <p> Term of Services </p>
          <p> Privacy Policy </p>
          <p> Connect with me </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
