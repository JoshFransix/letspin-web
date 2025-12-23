import React, { useState, useEffect, useRef } from "react";
import { useSpring, useSpringValue, animated } from "react-spring";

import GamePadOld from "../GamePadOld";
import Columns from "../Columns";
import UpMenu from "./UpMenu";
import TvAppear from "../../assets/Web/11. Game GIFs/TV_Score_Appearance_animation copy.gif";
import TvWin from "../../assets/Web/11. Game GIFs/TV_Win_Animation_gif copy/TV_Win_Animation.gif";
import TvStay from "../../assets/Web/10. Game PNG/TV_Score_Appearance_animation_png/TV_Score_Appearance_animation_frame_009.png";

// Tv Avatars
import Cyclops from "../../assets/Web/10. Game PNG/TV_Avatars_png/CyclopsPunk_TV_avatar.png";
import CyberRacer from "../../assets/Web/10. Game PNG/TV_Avatars_png/CyberRacer_TV_avatar.png";
import Cyborg from "../../assets/Web/10. Game PNG/TV_Avatars_png/Cyborg_TV_avatar.png";
import GoldenArm from "../../assets/Web/10. Game PNG/TV_Avatars_png/GoldenArm_TV_avatar.png";
import GreenIrokez from "../../assets/Web/10. Game PNG/TV_Avatars_png/GreenIrokez_TV_avatar.png";
import GreenSoldier from "../../assets/Web/10. Game PNG/TV_Avatars_png/GreenSolder_TV_avatar.png";
import LadyPink from "../../assets/Web/10. Game PNG/TV_Avatars_png/LadyPink_TV_avatar.png";
import RedBlade from "../../assets/Web/10. Game PNG/TV_Avatars_png/RedBlade_TV_avatar.png";
import RedPunk from "../../assets/Web/10. Game PNG/TV_Avatars_png/RedPunk_TV_avatar.png";
import ToplessCap from "../../assets/Web/10. Game PNG/TV_Avatars_png/ToplessCap_TV_avatar.png";

import LoadThree from "../../assets/Web/11. Game GIFs/Rooms_LoadCoin_gif copy/LoadCoin_Rooms_3.gif";
import LoadFive from "../../assets/Web/11. Game GIFs/Rooms_LoadCoin_gif copy/LoadCoin_Rooms_5.gif";
import LoadTen from "../../assets/Web/11. Game GIFs/Rooms_LoadCoin_gif copy/LoadCoin_Rooms_10.gif";

import BallStay from "../../assets/Web/11. Game GIFs/Frtuna_Wheel_gif copy/Ball_Static_Animation.gif";
import BallBuild from "../../assets/Web/11. Game GIFs/Frtuna_Wheel_gif copy/Ball_Build_Animation.gif";

import Wheel from "../../assets/Web/11. Game GIFs/Frtuna_Wheel_gif copy/Fartuna_Mayatnic&Ball_Animation.gif";
import WheelStay from "../../assets/Web/10. Game PNG/Fartuna_Wheel_png/Fartuna_Mayatnic&Ball_Animation_png/Fartuna_Mayatnic&Ball_Animation_frame_000.png";
import Arrow from "../../assets/Web/11. Game GIFs/Frtuna_Wheel_gif copy/Fartuna_ArrowAround_Animation.gif";
import ArrowStay from "../../assets/Web/10. Game PNG/Fartuna_Wheel_png/Fartuna_ArrowAround_Animation_png/Fartuna_ArrowAround_Animation_frame_000.png";

import ItsYou from "../../assets/Web/11. Game GIFs/ItsYou_gif copy/ItsYou.gif";
import { RotateWheel } from "../Sprite";

const GamePlay = ({
  BigNumber,
  ethers,
  characters,
  chain,
  amountWin,
  size,
  playAgain,
  players,
  userAddress = "",
  gameWinner,
  destination,
  yourplayer,
  mycharacter,
  threeAngle,
  twoAngle,
  fiveAngle,
  tenAngle,
  showRules,
}) => {
  const [loadCoin, setLoadCoin] = useState(true);
  const [spinWheel, setSpinWheel] = useState(false);
  const [itsyou, setItsyou] = useState(true);
  const [pointPlayer, setPointPlayer] = useState(true);

  const [angle, setAngle] = useState(0);

  const [initial, setInitial] = useState(0);
  const [currentDestination, setCurrentDestination] = useState(180 * 400);
  const [currentPosition, setCurrentPosition] = useState(0);
  // const [currentDestination, setCurrentDestination] = useState(
  //   Number(localStorage.getItem("destination"))
  // );

  const [winner, setWinner] = useState(false);
  const [afterwin, setAfterwin] = useState(false);

  const [currentTvPlayer, setCurrentTvPlayer] = useState();
  const [currentPlayer, setCurrentPlayer] = useState("Cyber");

  const spring = useSpring({
    from: {
      rotate: currentPosition,
      transform: `rotate(${currentPosition}deg)`,
    },
    to: {
      rotate: currentDestination,
      transform: `rotate(${currentDestination}deg)`,
    },
    delay: 5000,
    config: {
      mass: 1,
      tension: 8,
      friction: 10,
    },
    onStart: () => setWinner(false),
    onChange: {
      rotate: (rotate) => getValue(rotate),
    },
    // loop: { reset: false, reverse: false },
    onRest: () => assignWinner(),
  });

  const assignWinner = () => {
    if (gameWinner !== '0x0000000000000000000000000000000000000000') {
      setWinner(true);
      setTimeout(() => {
        setAfterwin(true);
      }, 5000);
    } else {
      spin()
    }
  };

  const spin = () => {
        setCurrentPosition(currentPosition)
        setCurrentDestination(180 * 250)

  }

  useEffect(() => {
    if(!destination) {
      spin()
    } 
  }, [currentPosition]);

  useEffect(() => {
    if (gameWinner !== "0x0000000000000000000000000000000000000000") {
      setCurrentDestination(destination)
    }
  }, [destination]);

  const getValue = (value) => {
    setCurrentPosition(value)
    if(destination === 0) {
      spin()
    }
    const arrow = document.getElementById("arrow");
    const newValue = getRotationAngle(arrow);
    // console.log(newValue);
    setAvatars(newValue);
  };

  const formatWinning = (win) => {
    if (win) return ethers.utils.formatEther(win);
    return -1;
  };

  const getPosition = (value) => {
    const player = players.find((player) => player.angle === value);
    return player?.character;
  };

  const getTvDisplay = (value) => {
    switch (value) {
      case "Cyclops":
        return Cyclops;
        break;
      case "LadyPink":
        return LadyPink;
        break;
      case "RedBlade":
        return RedBlade;
        break;
      case "RedPunk":
        return RedPunk;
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

      default:
        return ToplessCap;
    }
  };

  const setAvatars = (value) => {
    if (size === 2) {
      if (value >= twoAngle[0] - 5 && value <= twoAngle[0] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(twoAngle[0])));
        setCurrentPlayer(getPosition(twoAngle[0]));
      }
      if (value >= twoAngle[1] - 5 && value <= twoAngle[1] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(twoAngle[1])));
        setCurrentPlayer(getPosition(twoAngle[1]));
      }
    }
    if (size === 3) {
      if ((value >= 350 && value <= 360) || value === 0) {
        setCurrentTvPlayer(getTvDisplay(getPosition(threeAngle[0])));
        setCurrentPlayer(getPosition(threeAngle[0]));
      }
      if (value >= threeAngle[1] - 5 && value <= threeAngle[1] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(threeAngle[1])));
        setCurrentPlayer(getPosition(threeAngle[1]));
      }
      if (value >= threeAngle[2] - 5 && value <= threeAngle[2] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(threeAngle[2])));
        setCurrentPlayer(getPosition(threeAngle[2]));
      }
    }
    if (size === 5) {
      if ((value >= 350 && value <= 360) || value === 0) {
        setCurrentTvPlayer(getTvDisplay(getPosition(fiveAngle[0])));
        setCurrentPlayer(getPosition(fiveAngle[0]));
      }
      if (value >= fiveAngle[1] - 5 && value <= fiveAngle[1] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(fiveAngle[1])));
        setCurrentPlayer(getPosition(fiveAngle[1]));
      }
      if (value >= fiveAngle[2] - 5 && value <= fiveAngle[2] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(fiveAngle[2])));
        setCurrentPlayer(getPosition(fiveAngle[2]));
      }
      if (value >= fiveAngle[3] - 5 && value <= fiveAngle[3] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(fiveAngle[3])));
        setCurrentPlayer(getPosition(fiveAngle[3]));
      }
      if (value >= fiveAngle[4] - 5 && value <= fiveAngle[4] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(fiveAngle[4])));
        setCurrentPlayer(getPosition(fiveAngle[4]));
      }
    }
    if (size === 10) {
      if ((value >= 350 && value <= 360) || value === 0) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[0])));
        setCurrentPlayer(getPosition(tenAngle[0]));
      }
      if (value >= tenAngle[1] - 5 && value <= tenAngle[1] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[1])));
        setCurrentPlayer(getPosition(tenAngle[1]));
      }
      if (value >= tenAngle[2] - 5 && value <= tenAngle[2] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[2])));
        setCurrentPlayer(getPosition(tenAngle[2]));
      }
      if (value >= tenAngle[3] - 5 && value <= tenAngle[3] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[3])));
        setCurrentPlayer(getPosition(tenAngle[3]));
      }
      if (value >= tenAngle[4] - 5 && value <= tenAngle[4] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[4])));
        setCurrentPlayer(getPosition(tenAngle[4]));
      }
      if (value >= tenAngle[5] - 5 && value <= tenAngle[5] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[5])));
        setCurrentPlayer(getPosition(tenAngle[5]));
      }
      if (value >= tenAngle[6] - 5 && value <= tenAngle[6] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[6])));
        setCurrentPlayer(getPosition(tenAngle[6]));
      }
      if (value >= tenAngle[7] - 5 && value <= tenAngle[7] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[7])));
        setCurrentPlayer(getPosition(tenAngle[7]));
      }
      if (value >= tenAngle[8] - 5 && value <= tenAngle[8] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[8])));
        setCurrentPlayer(getPosition(tenAngle[8]));
      }
      if (value >= tenAngle[9] - 5 && value <= tenAngle[9] + 5) {
        setCurrentTvPlayer(getTvDisplay(getPosition(tenAngle[9])));
        setCurrentPlayer(getPosition(tenAngle[9]));
      }
    }
  };

  const getRotationAngle = (target) => {
    const obj = window.getComputedStyle(target, null);
    const matrix =
      obj.getPropertyValue("-webkit-transform") ||
      obj.getPropertyValue("-moz-transform") ||
      obj.getPropertyValue("-ms-transform") ||
      obj.getPropertyValue("-o-transform") ||
      obj.getPropertyValue("transform");

    let newAngle = 0;
    if (matrix !== "none") {
      const values = matrix.split("(")[1].split(")")[0].split(",");
      const a = values[0];
      const b = values[1];
      newAngle = Math.round(Math.atan2(b, a) * (180 / Math.PI));
    }
    const finalAngle = newAngle < 0 ? (newAngle += 360) : newAngle;
    setCurrentPosition(finalAngle);

    return finalAngle;
  };

  const setPoint = () => {
    setCurrentTvPlayer(getTvDisplay(yourplayer));
    setTimeout(() => {
      setPointPlayer(true);
    }, 1000);

    setTimeout(() => {
      setPointPlayer(false);
    }, 4000);
  };

  useEffect(() => {
    setPoint();
    // console.log(players);
    // console.log(destination);
    // console.log(currentDestination);

    if (spinWheel === false) {
      setTimeout(() => {
        setSpinWheel(true);
      }, 5000);
    }
  }, []);

  return (
    <div className="relative top-0 left-0 z-[-1] w-full h-full lgmd:-left-[5px]">
      {pointPlayer && (
        <div className="w-[350px] transition-element transition-[opacity_ease-in-out] h-full bg-black opacity-75 fixed top-0 left-0 z-[200] lgsm:w-[80%]"></div>
      )}
      {afterwin && (
        <div className="w-[350px] text-center flex flex-col justify-center items-center transition-element transition-[opacity_ease-in-out] h-full bg-black opacity-85 fixed top-0 left-0 z-[400] lgsm:w-[80%]">
          <div className="-mt-[18rem] text-white w-[270px] mx-auto lg:w-[250px]">
            <div className="mb-3">
              {gameWinner === userAddress ? (
                <h3>
                  You win {formatWinning(amountWin)}{" "}
                  {chain?.nativeCurrency.name}
                </h3>
              ) : (
                <span>
                  You loose <br />{" "}
                  <span className="w-[100px]">{gameWinner.slice(0, 6)}...</span>{" "}
                  wins {formatWinning(amountWin)} {chain?.nativeCurrency.name}
                </span>
              )}
            </div>

            <div
              onClick={playAgain}
              className="text-sm hover-bg-primary cursor-pointer transition-element rounded-md text-center py-2 px-1 border border-primary text-primary bg-secondary"
            >
              Play again
            </div>
          </div>
        </div>
      )}
      <div className="lgmd:scale-[0.9]">
        <GamePadOld />
      </div>
      <div className="absolute top-[25px] left-[8px] lgmd:scale-[0.85] lgmd:left-[34px] lgmd:top-[10px]">
        <UpMenu showRules={showRules} />
      </div>
      <div className="z-[120] top-[18px] left-[28.7%] absolute w-[12%] lgmd:left-[35%] lgmd:top-[8px] md:-ml-[4%]">
        {!winner && <img src={TvStay} alt="Tv" />}
        {/* {winner && (
          <img
            src={TvWin}
            alt="Tv"
            className="-mt-[4rem] absolute -top-[10px] left-[0.5px]"
          />
        )} */}
        {winner && gameWinner === userAddress && (
          <img
            src={TvWin}
            alt="Tv"
            className="-mt-[4rem] absolute -top-[10px] left-[0.5px]"
          />
        )}
        {winner && gameWinner !== userAddress && <img src={TvStay} alt="Tv" />}
      </div>
      {/* Avatars */}
      <div className="z-[220] top-[66px] left-[33.4%] scale-[108%] absolute w-full md:top-[52px] md:left-[35.3%]">
        {!winner && (
          <div>
            <img src={currentTvPlayer} alt="Tv" />
            {pointPlayer && (
              <h3 className="you-text -mt-[2.2rem] ml-3 text-xs">
                IT'S <br /> YOU
              </h3>
            )}
          </div>
        )}
      </div>

      {/* Load Coins */}
      {/* {loadCoin && (
        <div className="z-[90] absolute no-select top-[160px] scale-75 left-[77px]">
          {size === 3 && (
            <div>
              <img src={LoadThree} alt="load three" />
            </div>
          )}
          {size === 5 && (
            <div>
              <img src={LoadFive} alt="load three" />
            </div>
          )}
          {size === 10 && (
            <div>
              <img src={LoadTen} alt="load three" />
            </div>
          )}
        </div>
      )} */}

      <div className="lgmd:scale-[0.9] lgmd:-ml-2 lgsm:scale-[0.87] lgsm:-ml-4">
        <Columns
          characters={characters}
          size={size}
          winner={winner}
          currentPlayer={currentPlayer}
          yourplayer={yourplayer}
          pointPlayer={pointPlayer}
          players={players}
          twoAngle={twoAngle}
          threeAngle={threeAngle}
          fiveAngle={fiveAngle}
          tenAngle={tenAngle}
        />
      </div>
      {/* Spinner */}
      <div className="lgmd:scale-[0.85] lgmd:-ml-2 z-[100]">
        <div className="z-[90] no-select absolute scale-[120%] top-[273px] left-[134px] lgmd:top-[293px]">
          <img src={spinWheel ? Wheel : WheelStay} alt="Ball Stay" />
        </div>
        <div className="  z-[90] no-select scale-[120%] absolute top-[257px] left-[119px] lgmd:top-[277px]">
          <animated.img id="arrow" src={ArrowStay} alt="Arrow" style={spring} />
          {/* <RotateWheel
            src={ArrowStay}
            id="arrow"
            alt="Arrow"
            stop={destination.toString()}
            className="h-full w-full "
          /> */}
        </div>
        <div className="z-[90] w-[92px] h-[92px] rounded-full border-2 border-white absolute scale-[120%] top-[270px] left-[132px] lgmd:top-[291px]"></div>
      </div>
    </div>
  );
};

export default GamePlay;
