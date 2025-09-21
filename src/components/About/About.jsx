import React from "react";
import "./About.css";
import barca from "../../assets/barca.webp";
import profile from "../../assets/hprofile.jpg";

const About = () => {
  return (
    <div id="About Me" className="about">
      <div className="about-title">
        <h1> About Me </h1>
        <img src={barca} alt="" className="barca-image" />
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={profile} alt="" className="h-img" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              {" "}
              I’m Hardik Murudi, a frontend developer who enjoys building
              interactive and practical web experiences. During my internship, I
              created a car company webpage, and I’ve also worked on a 3D
              exoplanet explorer.
            </p>
            <p>
              {" "}
              I like combining design, usability, and code to bring ideas to
              life.{" "}
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p> HTML & CSS </p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p> React.js & C </p>
              <hr style={{ width: "80%" }} />
            </div>
            <div className="about-skill">
              <p> JavaScript & SQL </p>
              <hr style={{ width: "40%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1> Technical Achievements </h1>
          <p>
            {" "}
            Frontend Developer Intern at W.E.-Matter – built responsive pages
            with React.js and Git workflows. BookWorm marketplace (WhatsApp API
            integration), Exohabitat (React + Three.js 3D visualization),
            Lamborghini-Evo (car company webpage).
          </p>
        </div>

        <div className="about-achievement">
          <h1> Other Achievements </h1>
          <p>
            {" "}
            State-level Karate Champion. Served as Sports Captain; awarded Best
            Football Player (School).{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
