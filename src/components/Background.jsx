import React from "react";
import BackgroundCity from "../assets/Web/8. Background (city & sky)/8.1. Background constructor/8.1_BackgroundCity.png";
import BackgroundSky from "../assets/Web/8. Background (city & sky)/8.1. Background constructor/8.1_BackgroundSky.png";
import CrowdOne from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_1.png";
import CrowdTwo_One from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_2_part-1.png";
import CrowdTwo_Two from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_2_part-2.png";
import CrowdThree_One from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_3_part-1.png";
import CrowdThree_Two from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_3_part-2.png";
import CrowdFour from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_4_pattern.png";
import CrowdFive from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_6_pattern.png";
import { Crowd } from "./Sprite";

const Background = () => {
  return (
    <div className="!overflow-hidden h-screen no-select">
      <img
        src={BackgroundCity}
        alt="Background_City"
        className="absolute z-[10] h-screen top-0 left-0 w-full"
      />
      <img
        src={BackgroundSky}
        alt="Background_City"
        className="absolute z-[5] h-screen top-0 left-0 w-full"
      />
      {/* <img
        src={CrowdOne}
        alt="Background_City"
        className="absolute z-[50] bottom-0 left-0 w-full"
      /> */}
      <div className="absolute z-[50] -bottom-[4px] left-0 h-[81px] w-full">
        <Crowd sprite="one" className="w-full h-full" />
      </div>
      <div className="absolute z-[45] bottom-[5px] h-[80px] left-[5px] w-full">
        <Crowd sprite="twoOne" className="w-full h-full" />
      </div>
      <div className="absolute z-[45] bottom-[5px] h-[80px] -right-[10px] w-full">
        <Crowd sprite="twoTwo" className="w-full h-full" />
      </div>
      <div className="absolute z-[43] bottom-[0px] h-[80px] -left-[7px] w-full">
        <Crowd sprite="threeOne" className="w-full h-full" />
      </div>
      <div className="absolute z-[43] bottom-[0px] h-[80px] right-[4px] w-full">
        <Crowd sprite="threeTwo" className="w-full h-full" />
      </div>
      <div className="absolute z-[42] bottom-[7px] h-[80px] right-0 w-full">
        <Crowd sprite="four" className="w-full h-full" />
      </div>
      <div className="absolute z-[41] bottom-[0px] h-[120px] scale-75 -left-[100px] w-full">
        <Crowd sprite="five" className="w-full h-full" />
      </div>
      <div className="absolute z-[41] bottom-[0px] h-[120px] scale-75 left-[464px] w-full">
        <Crowd sprite="five" className="w-full h-full" />
      </div>
      <div className="absolute z-[41] bottom-[0px] h-[120px] scale-75 -right-[120px] w-full">
        <Crowd sprite="five" className="w-full h-full" />
      </div>
      {/* <img
        src={CrowdTwo_One}
        alt="Background_City"
        className="absolute z-[45] bottom-[5px] left-[5px] w-[50%]"
      /> */}
      {/* <img
        src={CrowdTwo_Two}
        alt="Background_City"
        className="absolute z-[45] bottom-0 -right-[10px] w-[50%]"
      /> */}
      {/* <img
        src={CrowdThree_One}
        alt="Background_City"
        className="absolute z-[43] bottom-[0px] -left-[7px] w-[50%]"
      /> */}
      {/* <img
        src={CrowdThree_Two}
        alt="Background_City"
        className="absolute z-[43] bottom-0 right-[4px] w-[50%]"
      /> */}
      {/* <img
        src={CrowdFour}
        alt="Background_City"
        className="absolute z-[42] bottom-[7px] left-0 w-[50%]"
      /> */}
      {/* <img
        src={CrowdFour}
        alt="Background_City"
        className="absolute z-[42] bottom-[7px] right-0 w-[50%]"
      /> */}
      {/* <img
        src={CrowdFive}
        alt="Background_City"
        className="absolute z-[41] bottom-[0px] scale-75 -left-[100px] w-[50%]"
      />
      <img
        src={CrowdFive}
        alt="Background_City"
        className="absolute z-[41] bottom-[0px] scale-75 left-[464px] w-[50%]"
      />
      <img
        src={CrowdFive}
        alt="Background_City"
        className="absolute z-[41] bottom-[0px] scale-75 -right-[120px] w-[50%]"
      /> */}
    </div>
  );
};

export default Background;
