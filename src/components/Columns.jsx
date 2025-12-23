import React, { useState } from "react";
// Two
import BlackLineColumnsOne from "../assets/Web/10. Game PNG/Room_2_columns_png/Room_1_BlackLines.png";
// Three
import BlackLineColumnsThree from "../assets/Web/10. Game PNG/Room_3_columns_png/Room_3_BlackLines.png";
import RedLineColumnsThree from "../assets/Web/10. Game PNG/Room_3_columns_png/Room_3_RedLines.png";
// Five
import BlackLineColumnsFive from "../assets/Web/10. Game PNG/Room_5_columns_png/Room_5_BlackLines.png";
import RedLineColumnsFive from "../assets/Web/10. Game PNG/Room_5_columns_png/Room_5_RedLines.png";
// Ten
import BlackLineTenFront from "../assets/Web/10. Game PNG/Room_10_columns_png/Room_10_BlackLines_Front.png";
import BlackLineTenBack from "../assets/Web/10. Game PNG/Room_10_columns_png/Room_10_BlackLines_Back.png";
import RedLineTenFront from "../assets/Web/10. Game PNG/Room_5_columns_png/Room_5_RedLines.png";
import RedLineTenBack from "../assets/Web/10. Game PNG/Room_5_columns_png/Room_5_RedLines.png";

import ItsYou from "../assets/Web/11. Game GIFs/ItsYou_gif copy/ItsYou.gif";
import SelectLight from "../assets/Web/11. Game GIFs/SelectLight_gif copy/SelectLight_Animation.gif";
import WinnerLight from "../assets/Web/11. Game GIFs/SelectLight_gif copy/WinerSelectLight_PinpongAnimation.gif";

import styled, { keyframes } from "styled-components";

import { AnimateY, Character, Winner } from "./Sprite";

const Columns = ({
  characters = [],
  players = [],
  size,
  winner,
  yourplayer,
  pointPlayer,
  currentPlayer,
  twoAngle,
  threeAngle,
  fiveAngle,
  tenAngle,
}) => {
  const getStyle = (value, column) => {
    if (value === yourplayer && value === "Cyclops" && pointPlayer) {
      if (column === 1) {
        return { zIndex: 200, marginTop: "17px", marginLeft: "5px" };
      } else {
        return { zIndex: 200, marginTop: "0px" };
      }
    }

    if (value === yourplayer && value === "GreenIrokez" && pointPlayer) {
      return { zIndex: 200, marginTop: "0px" };
    }
    if (value === yourplayer && value === "Cyber" && pointPlayer) {
      return { zIndex: 200, marginTop: "5px", marginLeft: "2px" };
    }
    if (value === yourplayer && value === "ToplessCap" && pointPlayer) {
      return { zIndex: 200, marginTop: "0px", marginLeft: "-10px" };
    }
    if (value === yourplayer && pointPlayer) {
      return { zIndex: 200 };
    }

    if (value === "LadyPink") {
      if (column === 0) {
        return { marginTop: "0px", marginLeft: "4px" };
      } else {
        return { marginTop: "-4px" };
      }
    } else if (value === "ToplessCap") {
      if (column === 1) {
        return { marginTop: "23px", marginLeft: "-5px" };
      } else {
        return { marginTop: "7px", marginLeft: "-7px" };
      }
    } else if (value === "Cyclops") {
      if (column === 0) {
        return { marginTop: "0px" };
      } else if (column === 1) {
        return { marginTop: "19px", marginLeft: "3px" };
      } else {
        return { marginTop: "-2px" };
      }
    } else if (value === "Cyber") {
      if (column === 1) {
        return { marginTop: "25px", marginLeft: "8px" };
      } else if (column === 2) {
        return { marginTop: "2px" };
      } else {
        return { marginTop: "7px", marginLeft: "0px" };
      }
    } else if (value === "Cyborg") {
      if (column === 1) {
        return { marginTop: "12px", marginLeft: "3px" };
      } else {
        return { marginTop: "-5px", marginLeft: "3px" };
      }
    } else if (value === "RedPunk") {
      if (column === 1) {
        return { marginTop: "22px", marginLeft: "7px" };
      } else {
        return { marginTop: "5px", marginLeft: "2px" };
      }
    } else if (value === "Golden") {
      if (column === 1) {
        return { marginTop: "22px", marginLeft: "5px" };
      } else {
        return { marginTop: "5px", marginLeft: "2px" };
      }
    } else if (value === "GreenIrokez") {
      if (column === 0) {
        return { marginTop: "-2px", marginLeft: "2px" };
      }
      if (column === 1) {
        return { marginTop: "15px", marginLeft: "2px" };
      }
      if (column === 2) {
        return { marginTop: "-1px", marginLeft: "0px" };
      } else {
        return { marginTop: "-6px", marginLeft: "7px" };
      }
    } else if (value === "GreenSoldier") {
      if (column === 1) {
        return { marginTop: "24px", marginLeft: "8px" };
      }
      if (column === 0) {
        return { marginTop: "11px", marginLeft: "5px" };
      } else {
        return { marginTop: "24px", marginLeft: "8px" };
      }
    } else if (value === "RedBlade") {
      if (column === 1) {
        return { marginTop: "19px", marginLeft: "4px" };
      } else if (column === 4) {
        return { marginTop: "-5px", marginLeft: "0px" };
      } else {
        return { marginTop: "0px", marginLeft: "0px" };
      }
    }
  };

  const firstDiv = (value) => {
    switch (value) {
      case "Cyborg":
        return "-mt-[4px] -ml-[3px]";
    }
  };
  const secondDiv = (value) => {
    switch (value) {
      case "Cyborg":
        return "w-[16px] h-[35px] mt-[8px] ml-[3px]";
      case "RedBlade":
        return "w-[23px] h-[41px]";
      case "Cyber":
        return "w-[18px] h-[38px] -mt-[5px] -ml-[2px]";
      case "LadyPink":
        return "w-[18px] h-[38px] -ml-[4px]";
      case "Cyclops":
        return "w-[23px] h-[40px] -mt-[2px]";
      case "RedPunk":
        return "w-[19px] h-[36px]";
      case "GreenIrokez":
        return "w-[17px] h-[38px] ml-[4px] mt-[2px]";
      case "ToplessCap":
        return "w-[23px] h-[51px] ml-[2px] -mt-[23px]";
      case "GreenSoldier":
        return "w-[16px] h-[35px] ml-[1px] -mt-[1px]";

      default:
        return "w-[24px] h-[35px] -ml-[9px] -mt-[1px]";
    }
  };
  const winnerDiv = (value) => {
    switch (value) {
      case "Cyborg":
        return "w-[27px] h-[41px] -ml-[1px]";
      case "Cyber":
        return "w-[28px] h-[44px] -ml-[2px] -mt-[15px]";
      case "RedBlade":
        return "w-[31px] h-[47px] -ml-[0px] -mt-[10px]";
      case "LadyPink":
        return "w-[25px] h-[43px] -ml-[2px] -mt-[8px]";
      case "Cyclops":
        return "w-[27px] h-[46px] -ml-[1px] -mt-[6px]";
      case "RedPunk":
        return "w-[28px] h-[42px] -ml-[1px] -mt-[9px]";
      case "ToplessCap":
        return "w-[28px] h-[54px] ml-[4px] -mt-[26px]";
      case "GreenIrokez":
        return "w-[27px] h-[44px] ml-[0px] -mt-[6px]";
      case "GreenSoldier":
        return "w-[27px] h-[41px] ml-[0px] -mt-[6px]";
      case "Golden":
        return "w-[30px] h-[42px] -ml-[8px] -mt-[15px]";

      default:
        return;
    }
  };
  const standLight = (value) => {
    switch (value) {
      case "Cyborg":
        return "-ml-[13px] -mt-[9px]";
      case "ToplessCap":
        return "-ml-[6px] -mt-[16px]";

      default:
        return "-ml-[15px] -mt-[16px]";
    }
  };
  const selectLight = (value) => {
    switch (value) {
      case "Cyborg":
        return "-ml-[12px] -mt-[13px]";
      case "Cyber":
        return "-ml-[14.5px] -mt-[21px]";
      case "RedBlade":
        return "-mt-[1rem] -ml-[11px]";
      case "LadyPink":
        return "-mt-[1rem] -ml-[18px]";
      case "Cyclops":
        return "-mt-[1rem] -ml-[13px]";
      case "RedPunk":
        return "-mt-[1rem] -ml-[14px]";
      case "GreenIrokez":
        return "-mt-[1rem] -ml-[14px]";
      case "ToplessCap":
        return "-mt-[1.3rem] -ml-[5px]";
      case "GreenSoldier":
        return "-mt-[1.5rem] -ml-[12px]";
      default:
        return "-mt-[1.5rem] -ml-[17px]";
    }
  };

  const getPosition = (value) => {
    const player = players.find((player) => player.angle === value);
    return player?.character;
  };

  const [two, setTwo] = useState([
    {
      firstDiv: "top-[222px] left-[284px]",
      secondDiv: "w-[22px] h-[51px]",
      winnerDiv: "w-[28px] h-[54px] -mt-[7px] ml-[2px]",
      character: getPosition(twoAngle[0]),
      selectLight: "mt-[0.1rem] -ml-[0.5rem]",
    },
    {
      firstDiv: "top-[204px] left-[39px]",
      secondDiv: "w-[20px] h-[40px]",
      winnerDiv: "w-[27px] h-[46px] -mt-[10px] -ml-[1px]",
      character: getPosition(twoAngle[1]),
      selectLight: "-mt-[0.9rem] -ml-[0.84rem]",
    },
  ]);
  const [three, setThree] = useState([
    {
      firstDiv: "top-[142px] left-[165px]",
      secondDiv: "w-[20px] h-[40px]",
      winnerDiv: "w-[27px] h-[46px] -mt-[10px] -ml-[1px]",
      character: getPosition(threeAngle[0]),
      selectLight: "-mt-[0.9rem] -ml-[0.84rem]",
    },
    {
      firstDiv: "top-[346px] left-[305px]",
      secondDiv: "w-[22px] h-[51px]",
      winnerDiv: "w-[28px] h-[54px] -mt-[7px] ml-[2px]",
      character: getPosition(threeAngle[1]),
      selectLight: "mt-[0.1rem] -ml-[0.5rem]",
    },
    {
      firstDiv: "w-[300px] top-[369px] left-[25px]",
      secondDiv: "w-[20px] h-[36px]",
      winnerDiv: "w-[28px] h-[42px] -mt-[10px] -ml-[3px]",
      character: getPosition(threeAngle[2]),
      selectLight: "-mt-[1.2rem] -ml-[0.9rem]",
    },
  ]);
  const [five, setFive] = useState([
    {
      firstDiv: "top-[143px] left-[166px]",
      secondDiv: "w-[22px] h-[40px]",
      winnerDiv: "w-[27px] h-[46px] -mt-[8px] -ml-[2px]",
      character: getPosition(fiveAngle[0]),
      selectLight: "-mt-[0.8rem] -ml-[0.9rem]",
    },

    {
      firstDiv: "top-[219px] left-[304px]",
      secondDiv: "w-[22px] h-[51px]",
      winnerDiv: "w-[28px] h-[54px] -mt-[7px] ml-[2px]",
      character: getPosition(fiveAngle[1]),
      selectLight: "mt-[0.3rem] -ml-[0.43rem]",
    },
    {
      firstDiv: "top-[400px] left-[259px]",
      secondDiv: "w-[22px] h-[38px]",
      winnerDiv: "w-[25px] h-[43px] -mt-[7px] -ml-[2px]",
      character: getPosition(fiveAngle[2]),
      selectLight: "-mt-[0.7rem] -ml-[1rem]",
    },
    {
      firstDiv: "top-[397px] left-[74px]",
      secondDiv: "w-[22px] h-[41px]",
      winnerDiv: "w-[31px] h-[47px] -mt-[7px] -ml-[2px]",
      character: getPosition(fiveAngle[3]),
      selectLight: "-mt-[0.6rem] -ml-[0.82rem]",
    },
    {
      firstDiv: "top-[240px] left-[22px]",
      secondDiv: "w-[20px] h-[36px]",
      winnerDiv: "w-[28px] h-[42px] -mt-[7px] -ml-[2px]",
      character: getPosition(fiveAngle[4]),
      selectLight: "-mt-[1rem] -ml-[1rem]",
    },
  ]);
  const [ten, setTen] = useState([
    {
      firstDiv: "top-[142px] left-[165px]",
      character: getPosition(tenAngle[0]),
      selectLight: "-mt-[0.9rem] -ml-[0.9rem]",
    },
    {
      firstDiv: "top-[166px] left-[234px]",
      character: getPosition(tenAngle[1]),
      selectLight: "-mt-[1.3rem] -ml-[1.1rem]",
    },
    {
      firstDiv: "top-[234px] left-[288px]",
      character: getPosition(tenAngle[2]),
      selectLight: "mt-[0.3rem] -ml-[0.4rem]",
    },
    {
      firstDiv: "top-[305px] left-[315px]",
      character: getPosition(tenAngle[3]),
      selectLight: "-mt-[0.7rem] -ml-[1.1rem]",
    },
    {
      firstDiv: "top-[391px] left-[240px]",
      character: getPosition(tenAngle[4]),
      selectLight: "-mt-[1rem] -ml-[0.93rem]",
    },
    {
      firstDiv: "top-[425px] left-[167px]",
      character: getPosition(tenAngle[5]),

      selectLight: "-mt-[1rem] -ml-[0.93rem]",
    },
    {
      firstDiv: "top-[389px] left-[91px]",
      character: getPosition(tenAngle[6]),
      selectLight: "-mt-[0.7rem] -ml-[0.85rem]",
    },

    {
      firstDiv: "top-[310px] left-[14px]",
      character: getPosition(tenAngle[7]),
      selectLight: "-mt-[1.25rem] -ml-[0.6rem]",
    },
    {
      firstDiv: "top-[242px] left-[45px]",
      character: getPosition(tenAngle[8]),
      selectLight: "-mt-[1.3rem] -ml-[1.1rem]",
    },
    {
      firstDiv: "top-[165px] left-[102px]",
      character: getPosition(tenAngle[9]),
      selectLight: "-mt-[1.1rem] -ml-[1rem]",
    },
  ]);

  return (
    <div className="">
      {/* Three */}
      {size === 2 && (
        <div className="no-select">
          <div className="absolute top-[320px] left-[44px] z-50">
            <img
              src={BlackLineColumnsOne}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>
          <div className="absolute top-[320px] left-[284px] z-50">
            <img
              src={BlackLineColumnsOne}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>

          {two.map((player, index) => (
            <div
              key={index}
              style={getStyle(player.character, index)}
              className={`z-[50] absolute w-[300px] h-full ${player.firstDiv}`}
            >
              <div className=" -top-[50px] absolute scale-[65%]">
                <img
                  src={ItsYou}
                  alt="Tv"
                  className={
                    pointPlayer && yourplayer === player.character
                      ? "block"
                      : "hidden"
                  }
                />
              </div>

              {winner && currentPlayer === player.character ? (
                <div
                  className={`z-[-1] absolute scale-[140%] ${selectLight(
                    player.character
                  )}`}
                >
                  <img
                    src={WinnerLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              ) : (
                <div
                  className={`z-[-1] absolute scale-[120%] ${standLight(
                    player.character
                  )}`}
                >
                  <img
                    src={SelectLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              )}
              {winner && currentPlayer === player.character ? (
                <div className={winnerDiv(player.character)}>
                  <Winner
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              ) : (
                <div className={secondDiv(player.character)}>
                  <Character
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Three */}
      {size === 3 && (
        <div className="no-select">
          <div className="absolute top-[290px] left-[74px] z-50">
            <img
              src={BlackLineColumnsThree}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>

          {three.map((player, index) => (
            <div
              key={index}
              style={getStyle(player.character, index)}
              className={`z-[50] absolute w-[300px] h-full ${player.firstDiv}`}
            >
              <div className=" -top-[50px] absolute scale-[65%]">
                <img
                  src={ItsYou}
                  alt="Tv"
                  className={
                    pointPlayer && yourplayer === player.character
                      ? "block"
                      : "hidden"
                  }
                />
              </div>

              {winner && currentPlayer === player.character ? (
                <div
                  className={`z-[-1] absolute scale-[140%] ${selectLight(
                    player.character
                  )}`}
                >
                  <img
                    src={WinnerLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              ) : (
                <div
                  className={`z-[-1] absolute scale-[120%] ${standLight(
                    player.character
                  )}`}
                >
                  <img
                    src={SelectLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              )}
              {winner && currentPlayer === player.character ? (
                <div className={winnerDiv(player.character)}>
                  <Winner
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              ) : (
                <div className={secondDiv(player.character)}>
                  <Character
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Five */}
      {size === 5 && (
        <div className="no-select">
          <div className="absolute top-[290px] left-[74px] z-50">
            <img
              src={RedLineColumnsFive}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>

          {five.map((player, index) => (
            <div
              key={index}
              style={getStyle(player.character, index)}
              className={`z-[50] absolute w-[300px] h-full ${player.firstDiv}`}
            >
              <div
                className={` -top-[50px] absolute scale-[65%] ${
                  player.character === characters[2]
                    ? " ml-[10px]"
                    : player.character === characters[3]
                    ? "ml-[4px]"
                    : ""
                }`}
              >
                <img
                  src={ItsYou}
                  alt="Tv"
                  className={
                    pointPlayer && yourplayer === player.character
                      ? "block"
                      : "hidden"
                  }
                />
              </div>
              {winner && currentPlayer === player.character ? (
                <div
                  className={`z-[-1] absolute scale-[140%] ${selectLight(
                    player.character
                  )}`}
                >
                  <img
                    src={WinnerLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              ) : (
                <div
                  className={`z-[-1] absolute scale-[120%] ${standLight(
                    player.character
                  )}`}
                >
                  <img
                    src={SelectLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              )}
              {winner && currentPlayer === player.character ? (
                <div className={winnerDiv(player.character)}>
                  <Winner
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              ) : (
                <div className={secondDiv(player.character)}>
                  <Character
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Ten */}
      {size === 10 && (
        <div className="no-select">
          <div className="absolute top-[280px] left-[74px] z-50">
            <img
              src={BlackLineTenFront}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>
          <div className="absolute top-[290px] left-[74px] z-40">
            <img
              src={BlackLineTenBack}
              alt="BlackLineColumns"
              className="scale-[160%]"
            />
          </div>

          {ten.map((player, index) => (
            <div
              key={index}
              style={getStyle(player.character, index)}
              className={`z-[50] absolute w-[300px] h-full ${player.firstDiv}`}
            >
              <div
                className={` -top-[50px] absolute scale-[65%] ${
                  index === 7 ? "ml-1" : ""
                }`}
              >
                <img
                  src={ItsYou}
                  alt="Tv"
                  className={
                    pointPlayer && yourplayer === player.character
                      ? "block"
                      : "hidden"
                  }
                />
              </div>
              {winner && currentPlayer === player.character ? (
                <div
                  className={`z-[-1] absolute scale-[140%] ${selectLight(
                    player.character
                  )}`}
                >
                  <img
                    src={WinnerLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              ) : (
                <div
                  className={`z-[-1] absolute -ml-[1rem] -mt-[1rem]  scale-[120%] ${standLight(
                    player.character
                  )}`}
                >
                  <img
                    src={SelectLight}
                    alt="Tv"
                    className={
                      currentPlayer === player.character
                        ? "block transition-element"
                        : "hidden transition-element"
                    }
                  />
                </div>
              )}

              {winner && currentPlayer === player.character ? (
                <div className={winnerDiv(player.character)}>
                  <Winner
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              ) : (
                <div className={secondDiv(player.character)}>
                  <Character
                    sprite={player.character}
                    className="text-white h-full scale-[180%]"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Columns;
