import React, { useState } from "react";
import WaitWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_WaitSessionWindow.png";
import BaseWindow from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2_BaseWindow.png";
import DiscordButton from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.2. Discord Button/3.1.2.2_Discord_button_static.png";
import DiscordButtonPush from "../../../assets/Web/3. Menu Game Selection/3.1. Mobile Phone Menu Game Selection/3.1.2. Game Windows/3.1.2.2. Discord Button/3.1.2.2_Discord_button_push.png";

const Discord = () => {
  const [image, setImage] = useState(DiscordButton);
  return (
    <div className=" relative w-[250px] h-full">
      <img src={BaseWindow} alt="Discord" className="no-select" />
      <span className="text-[35px] absolute text-center top-[10px] left-[27px] text-white">
        Join <br /> next <br />
        session <br />
        24:00:00
      </span>
      <img
        onMouseDown={() => setImage(DiscordButtonPush)}
        onMouseUp={() => setImage(DiscordButton)}
        src={image}
        alt="Discord"
        className="relative -top-[115px] left-[10px] cursor-pointer"
      />
    </div>
  );
};

export default Discord;
