import React from "react";
import BackgroundOne from "../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.1. Background/3.1.1.2. Background Constructor/3.1.1.2_Background Constructor_1.png";
import BackgroundTwo from "../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.1. Background/3.1.1.2. Background Constructor/3.1.1.2_Background Constructor_2.png";
import BackgroundThree from "../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.1. Background/3.1.1.2. Background Constructor/3.1.1.2_Background Constructor_3.png";
import BackgroundFour from "../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.1. Background/3.1.1.2. Background Constructor/3.1.1.2_Background Constructor_4.png";

const Background = () => {
  return (
    <div className="w-full  opacity-80 no-select">
      <img src={BackgroundOne} alt="BgOne" className="absolute" />
      <img src={BackgroundTwo} alt="BgOne" className="absolute" />
      <img src={BackgroundThree} alt="BgOne" className="absolute top-2" />
      <img src={BackgroundFour} alt="BgOne" className="absolute bottom-1" />
    </div>
  );
};

export default Background;
