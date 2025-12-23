import React, { useState } from "react";
import WaitWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_WaitSessionWindow.png";
import BaseWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_BaseWindow.png";
import PlayButton from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.1. Play Button/3.1.2.1_Play_button_static.png";
import PlayButtonPush from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.1. Play Button/3.1.2.1_Play_button_push.png";
import GameOneImage from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/GameOneImage.png";

const GameOne = ({ play }) => {
  const [image, setImage] = useState(PlayButton);
  return (
    <div className=" relative w-[250px] h-full">
      <img src={BaseWindow} alt="Discord" className="no-select" />
      {/* <span className="text-[35px] absolute text-center top-[10px] left-[27px] text-white">
        Join <br /> next <br />
        session <br />
        24:00:hos
      </span> */}
      <img
        src={GameOneImage}
        alt="Game One Image"
        className="absolute no-select top-[12px] left-[11px] w-[211px] rounded-xl"
      />
      <img
        onClick={play}
        onMouseDown={() => setImage(PlayButtonPush)}
        onMouseUp={() => setImage(PlayButton)}
        src={image}
        alt="Discord"
        className="relative scale-95 -top-[115px] left-[10px] cursor-pointer"
      />
    </div>
  );
};

export default GameOne;
