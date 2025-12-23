import React from "react";
import CityBackground from "../assets/BackGround_png/City_Background.png";
import IndustrialBackground from "../assets/BackGround_png/Industrial_Background.png";
// Big Sky
import SkyOne from "../assets/BackGround_png/Sky_parts_for_animation_png/Big_parts_of_Sky_png/Sky_parts_for_animation_1.png";
import SkyTwo from "../assets/BackGround_png/Sky_parts_for_animation_png/Big_parts_of_Sky_png/Sky_parts_for_animation_2.png";
import SkyThree from "../assets/BackGround_png/Sky_parts_for_animation_png/Big_parts_of_Sky_png/Sky_parts_for_animation_3.png";
import SkyFour from "../assets/BackGround_png/Sky_parts_for_animation_png/Big_parts_of_Sky_png/Sky_parts_for_animation_4.png";
// Small sky
import SmallSkyOne from "../assets/BackGround_png/Sky_parts_for_animation_png/Small_parts_of_Sky_png/Sky_sigments_of_pattern_for_build_parts_1.png";
import SmallSkyTwo from "../assets/BackGround_png/Sky_parts_for_animation_png/Small_parts_of_Sky_png/Sky_sigments_of_pattern_for_build_parts_2.png";
import SmallSkyThree from "../assets/BackGround_png/Sky_parts_for_animation_png/Small_parts_of_Sky_png/Sky_sigments_of_pattern_for_build_parts_3.png";
import SmallSkyFour from "../assets/BackGround_png/Sky_parts_for_animation_png/Small_parts_of_Sky_png/Sky_sigments_of_pattern_for_build_parts_4.png";
// Ventilators
import VentilatorOne from "../assets/BackGround_png/Industrial_Ventilators_Animation_Crop_png/Industrial_Ventilators_Animation_CropScreen_frame_000.png";
import VentilatorTwo from "../assets/Web/11. Game GIFs/Industrial_Ventilators_Animation_CropScreen copy.gif";

const GamePadOld = () => {
  return (
    <div className="no-select z-[-1]">
      <img
        src={SkyOne}
        alt="City background"
        className="absolute top-0 left-0 z-10"
      />
      <img
        src={SkyTwo}
        alt="City background"
        className="absolute top-0 left-0 z-10"
      />
      <img
        src={SkyFour}
        alt="City background"
        className="absolute top-[50px] left-0 z-10"
      />
      <img
        src={SkyThree}
        alt="City background"
        className="absolute top-[88px] left-0 z-10"
      />
      <img
        src={CityBackground}
        alt="City background"
        className="absolute top-0 left-0 z-20 lgmd:h-[575px] lgmd:w-[340px]"
      />
      <img
        src={IndustrialBackground}
        alt="City background"
        className="absolute top-0 left-0 z-20 lgmd:h-[570px] lgmd:w-[340px]"
      />
      <img
        src={VentilatorTwo}
        alt="City background"
        className="absolute top-[111px] left-[260px] z-30 lgmd:top-[126px] lgmd:left-[250px] lgmd:scale-[0.95]"
      />
    </div>
  );
};

export default GamePadOld;
