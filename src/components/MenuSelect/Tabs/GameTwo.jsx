import React, { useState } from "react";
import WaitWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_WaitSessionWindow.png";
import BaseWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_BaseWindow.png";
import ComingSoon from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_ComingSoonWindow.png";
import PlayButton from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.1. Play Button/3.1.2.1_Play_button_static.png";
import PlayButtonPush from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.1. Play Button/3.1.2.1_Play_button_push.png";

const GameOne = () => {
  const [image, setImage] = useState(PlayButton);
  return (
    <div className=" relative w-[250px] h-full">
      <img src={ComingSoon} alt="Discord" className="no-select" />
      <div className="w-[230px] z-[-1] bg-[#005DAD] rounded-lg h-[225px] absolute text-center top-[0px] left-[0px] md:top-0 md:w-[233px] md:h-[228px] md:rounded-2xl"></div>
      <h3 className="relative text-center text-[#03AC69] -top-[265px] -left-[7px] text-[35px]  ">
        Coming <br /> Soon <br />
      </h3>
      {/* <img
        onMouseEnter={() => setImage(PlayButtonPush)}
        onMouseOut={() => setImage(PlayButton)}
        src={image}
        alt="Discord"
        className="relative -top-[115px] left-[10px] cursor-pointer"
      /> */}
    </div>
  );
};

export default GameOne;
