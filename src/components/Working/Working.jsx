import React from "react";
import "./Working.css";
import workbimg from "../../assets/barca.webp";
import mywork_data from "../../assets/mywork_data";

const Working = () => {
  return (
    <div id="work" className="working ">
      <div className="working-title">
        <h1> My latest work </h1>
        <img src={workbimg} alt="" className="thats-barca" />
      </div>

      <div className="working-container">
        {mywork_data.map((work, index) => (
          <div key={index} className="working-format">
            <img src={work.w_img} alt="" className="upload" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Working;
