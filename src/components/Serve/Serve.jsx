import React from "react";
import "./Serve.css";
import barca from "../../assets/barca.webp";
import Services_Data from "../../assets/services_data";

const Serve = () => {
  return (
    <div id="Services" className="serve">
      <div className="serve-title">
        <h1> My Services </h1>
        <img src={barca} alt="" className="barca-img" />
      </div>
      <div className="serve-container">
        {Services_Data.map((Ser, index) => (
          <div key={index} className="serve-format">
            <h3> {Ser.s_no} </h3>
            <h2> {Ser.s_name} </h2>
            <p> {Ser.s_desc} </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Serve;
