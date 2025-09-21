import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/hlogo.jpg";
import underline from "../../assets/barca.webp";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menuo from "../../assets/menu_open.svg";
import menuc from "../../assets/menu_close.svg";

const Navbar = () => {
  const [menu, setMenu] = useState("Home");

  return (
    <div className="navbar">
      <img src={logo} alt="" className="logo" />
      <img src={menuo} alt="" className="nav-open" />
      <ul className="nav-menu">
        <img src={menuc} alt="" className="nav-close" />
        <li>
          {" "}
          <AnchorLink className="anchor-link" href="#Home">
            {" "}
            <p onClick={() => setMenu("Home")}> Home</p>{" "}
          </AnchorLink>
          {menu === "Home" ? (
            <img src={underline} alt="" className="barcaa" />
          ) : (
            <></>
          )}{" "}
        </li>
        <li>
          {" "}
          <AnchorLink className="anchor-link" offset={50} href="#About Me">
            {" "}
            <p onClick={() => setMenu("About Me")}> About Me</p>{" "}
          </AnchorLink>{" "}
          {menu === "About Me" ? (
            <img src={underline} alt="" className="barcaa" />
          ) : (
            <></>
          )}{" "}
        </li>
        <li>
          {" "}
          <AnchorLink className="anchor-link" offset={50} href="#Services">
            {" "}
            <p onClick={() => setMenu("Services")}>
              Services{" "}
              {menu === "Services" ? (
                <img src={underline} alt="" className="barcaa" />
              ) : (
                <></>
              )}
            </p>{" "}
          </AnchorLink>{" "}
        </li>
        <li>
          {" "}
          <AnchorLink className="anchor-link" offset={50} href="#work">
            {" "}
            <p onClick={() => setMenu("work")}>
              Portfolio{" "}
              {menu === "work" ? (
                <img src={underline} alt="" className="barcaa" />
              ) : (
                <></>
              )}
            </p>{" "}
          </AnchorLink>
        </li>
        <li>
          {" "}
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            {" "}
            <p onClick={() => setMenu("contact")}>
              Contact
              {menu === "contact" ? (
                <img src={underline} alt="" className="barcaa" />
              ) : (
                <></>
              )}{" "}
            </p>{" "}
          </AnchorLink>
        </li>
      </ul>
      <div className="nav-connect">
        <AnchorLink className="anchor-link" offset={50} href="#contact">
          {" "}
          Connect With Me{" "}
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar;
