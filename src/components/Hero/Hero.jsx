import React from "react";
import "./Hero.css";
import profile from "../../assets/hprofile.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="Home" className="hero">
      <img src={profile} alt="" className="profile-image" />
      <h1>
        <span> I'm Hardik Murudi, </span> frontend developer based in India.
      </h1>
      <p>
        Previously worked as a Frontend Developer Intern at W.E.-Matter, where I
        built responsive features using React, JavaScript, HTML, and CSS. I
        collaborated through Git-based workflows, participating in code reviews
        and learning best practices in scalable frontend development.
      </p>
      <div className="hero-action">
        <div className="hero-connect">
          {" "}
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            {" "}
            Connect with me{" "}
          </AnchorLink>{" "}
        </div>
        <div className="hero-resume"> My resume </div>
      </div>
    </div>
  );
};

export default Hero;
