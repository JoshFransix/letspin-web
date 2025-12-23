import React, { useState } from "react";
import styled, { keyframes } from "styled-components";

// Crowd
import CrowdOne from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_1.png";
import CrowdTwo_One from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_2_part-1.png";
import CrowdTwo_Two from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_2_part-2.png";
import CrowdThree_One from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_3_part-1.png";
import CrowdThree_Two from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_3_part-2.png";
import CrowdFour from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_4_pattern.png";
import CrowdFive from "../assets/Web/7. Crowd People/7.1. People constructor/Growd_People_layer_6_pattern.png";

// Players Stay
import CyclopsStay from "../assets/Web/11. Game GIFs/Player_stay_gif copy/CyclopsPunk_Stay_player_animation.gif";
import LadyPinkStay from "../assets/Web/11. Game GIFs/Player_stay_gif copy/LadyPink_Stay_player_animation.gif";
import RedbladeStay from "../assets/Web/11. Game GIFs/Player_stay_gif copy/RedBlade_Stay_player_animation.gif";
import RedpunkStay from "../assets/Web/11. Game GIFs/Player_stay_gif copy/RedPunk_Stay_player_animation.gif";
import ToplesscapStay from "../assets/Web/11. Game GIFs/Player_stay_gif copy/ToplessCap_Stay_player_animation.gif";
import CyberRacer from "../assets/Web/11. Game GIFs/Player_stay_gif copy/CyberRacer_Stay_player_animation.gif";
import Cyborg from "../assets/Web/11. Game GIFs/Player_stay_gif copy/Cyborg_Stay_player_animation.gif";
import GoldenArm from "../assets/Web/11. Game GIFs/Player_stay_gif copy/GoldenArm_Stay_player_animation.gif";
import GreenIrokez from "../assets/Web/11. Game GIFs/Player_stay_gif copy/GreenIrokez_Stay_player_animation.gif";
import GreenSoldier from "../assets/Web/11. Game GIFs/Player_stay_gif copy/GreenSolder_Stay_player_animation.gif";

// Players Win
import CyclopsWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/CyclopsPunk_Win_player_animation.gif";
import LadyPinkWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/LadyPink_Win_player_animation.gif";
import RedbladeWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/RedBlade_Win_player_animation.gif";
import RedpunkWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/RedPunk_Win_player_animation.gif";
import ToplesscapWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/ToplessCap_Win_player_animation.gif";
import CyberRacerWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/CyberRacer_Win_player_animation.gif";
import CyborgWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/Cyborg_Win_player_animation.gif";
import GoldenArmWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/GoldenArm_Win_player_animation.gif";
import GreenIrokezWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/GreenIrokez_Win_player_animation.gif";
import GreenSoldierWin from "../assets/Web/11. Game GIFs/Player_win_gif copy/GreenSolder_Win_player_animation.gif";

// Room Loading
import RoomLoading from "../assets/EDITED_SPRITES/RoomLoading.png";
import RoomLoadingBottom from "../assets/EDITED_SPRITES/RoomLoadingBottomTwo.png";

// Spin Wheel
import ArrowStay from "../assets/Web/10. Game PNG/Fartuna_Wheel_png/Fartuna_ArrowAround_Animation_png/Fartuna_ArrowAround_Animation_frame_000.png";

const getPositionX = (value) => {
  switch (value) {
    case "loadroom":
      return -680;
      break;

    default:
      return -416;
  }
};

const getPositionY = (value) => {
  switch (value) {
    case "Cyclops":
      return -320;
      break;
    case "LadyPink":
      return -304;
      break;
    case "RedBlade":
      return -328;
      break;
    case "RedPunk":
      return -328;
      break;
    case "loadroombottom":
      return -580;
      break;

    default:
      return -416;
  }
};

const RenderX = (value) => keyframes`
  from {
    background-position: 0 0;
  } to {
    background-position:   ${getPositionX(value)}px 0;
  }
  `;

const RenderY = (value) => keyframes`
  from {
    background-position: 0 0;
  } to {
    background-position:  0 ${getPositionY(value)}px;
  }
  `;

const SpinWheel = (value) => keyframes`
  from {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  } to {
    -webkit-transform: rotate(${value !== "0" ? value : "360"}deg);
    transform: rotate(${value !== "0" ? value : "360"}deg);
  }
  `;

const CrowdAnimation = () => keyframes`
0% {
  -webkit-transform:translateY(0);
}

50% {
  -webkit-transform: translateY(-2%);
  transform:translateY(-2%);
}

100% {
  -webkit-transform: translateY(0);
  transform:translateY(0);
}
  `;

const getBackgroundX = (value) => {
  switch (value) {
    case "loadroom":
      return RoomLoading;
      break;

    default:
      return ToplesscapStay;
  }
};
const getBackgroundY = (value) => {
  switch (value) {
    case "Cyclops":
      return CyclopsStay;
      break;
    case "LadyPink":
      return LadyPinkStay;
      break;
    case "RedBlade":
      return RedbladeStay;
      break;
    case "RedPunk":
      return RedpunkStay;
      break;
    case "Cyber":
      return CyberRacer;
      break;
    case "Cyborg":
      return Cyborg;
      break;
    case "Golden":
      return GoldenArm;
      break;
    case "GreenIrokez":
      return GreenIrokez;
      break;
    case "GreenSoldier":
      return GreenSoldier;
      break;
    case "loadroombottom":
      return RoomLoadingBottom;
      break;

    default:
      return ToplesscapStay;
  }
};

const getStepsY = (value) => {
  switch (value) {
    case "loadroombottom":
      return 11;
      break;

    default:
      return 8;
  }
};

const getWinner = (value) => {
  switch (value) {
    case "Cyclops":
      return CyclopsWin;
      break;
    case "LadyPink":
      return LadyPinkWin;
      break;
    case "RedBlade":
      return RedbladeWin;
      break;
    case "RedPunk":
      return RedpunkWin;
      break;
    case "Cyber":
      return CyberRacerWin;
      break;
    case "Cyborg":
      return CyborgWin;
      break;
    case "Golden":
      return GoldenArmWin;
      break;
    case "GreenIrokez":
      return GreenIrokezWin;
      break;
    case "GreenSoldier":
      return GreenSoldierWin;
      break;

    default:
      return ToplesscapWin;
  }
};
const getDurationY = (value) => {
  switch (value) {
    case "loadroombottom":
      return "infinite";
      break;
    // 324 52.67
    default:
      return "infinite";
  }
};

const getCrowd = (value) => {
  switch (value) {
    case "one":
      return CrowdOne;
      break;
    case "twoOne":
      return CrowdTwo_One;
      break;

    case "twoTwo":
      return CrowdTwo_Two;
      break;

    case "threeOne":
      return CrowdThree_One;
      break;

    case "threeTwo":
      return CrowdThree_Two;
      break;

    case "four":
      return CrowdFour;
      break;

    case "five":
      return CrowdFive;
      break;
  }
};

export const AnimateY = styled.div`
  background: url(${(props) => getBackgroundY(props.sprite)});
  animation: ${(props) => RenderY(props.sprite)} 3s
    steps(${(props) => getStepsY(props.sprite)})
    ${(props) => getDurationY(props.sprite)};
`;

export const Character = styled.div`
  background: url(${(props) => getBackgroundY(props.sprite)});
`;
export const Winner = styled.div`
  background: url(${(props) => getWinner(props.sprite)});
`;
export const Crowd = styled.div`
  background: url(${(props) => getCrowd(props.sprite)});
  animation: ${(props) => CrowdAnimation()} 0.7s linear infinite;
`;

export const AnimateX = styled.div`
  background: url(${(props) => getBackgroundX(props.sprite)});
  animation: ${(props) => RenderX(props.sprite)} 1.2s steps(8) infinite;
`;

export const RotateWheel = styled.img`
  animation: ${(props) => SpinWheel(props.stop)} 0.2s linear
    ${(props) => (props.stop === "0" ? "infinite" : "5s")};
`;
