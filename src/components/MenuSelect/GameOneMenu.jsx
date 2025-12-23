import React, { useState, useEffect } from "react";
import UpMenu from "../GamePad/UpMenu";

import getGameSizeOptions from "../../util/contract/getGameSizeOptions";
import getBetOptions from "../../util/contract/getBetOptions";
import getBetAmountForRoomSize from "../../util/contract/getBetAmountForRoomSize";
import getWinningChance from "../../util/getWinningChance";
import getPotentialWinning from "../../util/getPotentialWinning";
import { useActiveChain } from "@thirdweb-dev/react";
import abi from "../../constants/SpinTheWheelABI.json";
import IconButton from "@mui/material/IconButton";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";

import GiveIt from "./GiveIt";

const GameOneMenu = ({ loadGame, goToMenu, showRules }) => {
  const chain = useActiveChain();

  const [current, setCurrent] = useState("game-size");
  const [chosenGame, setChosenGame] = useState(3);
  const [chance, setChance] = useState("33,33%");
  const [chosenBet, setChosenBet] = useState(0.01);
  const [gameSize, setGameSize] = useState([3, 5, 10]);
  const [betSize, setBetSize] = useState([0.01, 0.1, 1]);

  const goToBet = async (roomSize) => {
    setChosenGame(roomSize);

    // Fetch the correct bet amount for this room size
    try {
      const correctBet = await getBetAmountForRoomSize(roomSize);
      setChosenBet(correctBet);
      setCurrent("review"); // Skip bet selection, go directly to review
    } catch (error) {
      console.error("Error fetching bet amount:", error);
      setCurrent("bet-size"); // Fallback to bet selection
    }
  };

  const goToReview = (value) => {
    setChosenBet(value);
    setCurrent("review");
  };

  const handleLoadGame = (value) => {
    loadGame(value, chosenGame);
  };

  const goBack = () => {
    if (current === "game-size") {
      goToMenu();
    } else if (current === "bet-size") {
      setCurrent("game-size");
    } else if (current === "review") {
      setCurrent("game-size"); // Go back to room size selection
    }
  };

  useEffect(() => {
    if (current === "loading") {
      setTimeout(() => {
        gameStart(chosenGame);
      }, 1000);
    }
  }, [current]);

  useEffect(() => {
    getGameSizeOptions()
      .then((r) => {
        setGameSize(r);
        // console.log(r);
      })
      .catch(console.error);

    getBetOptions()
      .then((b) => {
        setBetSize(b);
        // console.log(b);
      })
      .catch((err) => console.error(err));
  }, [current]);
  return (
    <div className=" h-[470px] overflow-y-auto overflow-x-hidden w-[340px] p-1 bg-black relative top-[23px] left-[7px] rounded-lg lg:top-[20px] lgmd:h-[520px] lgmd:w-[73%] lgmd:top-[5px] lgmd:left-[3%]">
      {/* <h3 className="rounded-md py-1.5 w-full text-xl text-center text-primary bg-secondary border border-primary">
        Wallet name
      </h3> */}
      <div className="lgmd:scale-[0.9] lgmd:absolute lgmd:top-0 lgmd:left-0 lgsm:scale-[0.8] lgsm:left-[3%] md:mt-[3%] md:ml-[2.4%]">
        <UpMenu showRules={showRules} />
      </div>

      <div className="pb-12 pr-1.5 w-full lgsm:pr-0 lgsm:scale-[0.9] md:w-[96%] md:scale-100 md:-ml-3">
        {current === "game-size" && (
          <div className="relative mt-[6rem]">
            <div className="flex items-start justify-between">
              <IconButton
                onClick={goBack}
                size="small"
                sx={{ color: "#01fd74" }}
              >
                <ArrowBackIosIcon />
              </IconButton>
              <h1 className="text-white mb-2 text-[28px] text-center">
                Choose your game size:
              </h1>
            </div>
            {gameSize.map((option, index) => (
              <div key={index}>
                <h1
                  onClick={() => goToBet(option)}
                  className="hover-bg-primary cursor-pointer transition-element rounded-md text-center text-2xl py-2 border border-primary text-primary bg-secondary"
                >
                  {option} players
                </h1>
                <h2 className="transition-element text-primary text-lg text-center my-2 ">
                  Winning chance: {getWinningChance(option)}% Reward X{option}
                </h2>
              </div>
            ))}
          </div>
        )}
        {current === "bet-size" && (
          <div className="relative mt-[6rem]">
            <div className="flex items-start justify-between w-[92%]">
              <IconButton
                onClick={goBack}
                size="small"
                sx={{ color: "#01fd74" }}
              >
                <ArrowBackIosIcon />
              </IconButton>
              <h1 className="text-white mb-2 text-[28px] text-center">
                Choose your <br />
                bet size:
              </h1>
            </div>

            {betSize.map((option, index) => (
              <div key={index}>
                <h1
                  onClick={() => goToReview(option)}
                  className="mb-7 hover-bg-primary cursor-pointer transition-element rounded-md text-center text-2xl py-2 border border-primary text-primary bg-secondary"
                >
                  {option} {chain ? chain?.nativeCurrency.name : ""}
                </h1>
                {/* <h2 className="transition-element text-primary text-lg text-center my-2 ">
              Winning chance: {option.chance}
            </h2> */}
              </div>
            ))}
          </div>
        )}
        {current === "review" && (
          <div className="relative mt-[5.3rem]">
            <div className="flex items-center justify-between w-2/3">
              <IconButton
                onClick={goBack}
                size="small"
                sx={{ color: "#01fd74" }}
              >
                <ArrowBackIosIcon />
              </IconButton>
              <h1 className="text-white mb-2 text-2xl text-center">Review</h1>
            </div>

            <div>
              <div>
                <h2 className="transition-element text-primary text-lg text-center ">
                  Your bet:
                </h2>
                <h1 className="mb-3 transition-element rounded-md text-center text-xl py-2 border border-primary text-primary bg-secondary">
                  {chosenBet} {chain ? chain?.nativeCurrency.name : ""}
                </h1>
              </div>
              <div>
                <h2 className="transition-element text-primary text-lg text-center ">
                  Game size:
                </h2>
                <h1 className="mb-3 transition-element rounded-md text-center text-xl py-2 border border-primary text-primary bg-secondary">
                  {chosenGame} Players
                </h1>
              </div>

              <div className="mt-[1rem]">
                <h2 className="transition-element text-primary text-lg text-center ">
                  Winning chance: {getWinningChance(chosenGame)}% Reward X
                  {chosenGame}
                </h2>
                <h2 className="mt-2 transition-element text-primary text-base text-center ">
                  Pot: {getPotentialWinning(chosenGame, chosenBet)}{" "}
                  {chain.nativeCurrency ? chain.nativeCurrency.name : ""}
                </h2>
                <h2 className="transition-element text-primary text-base text-center ">
                  Minus gas & fees
                </h2>
              </div>
              <GiveIt
                roomSize={chosenGame}
                bet={chosenBet}
                abi={abi}
                setRoomId={handleLoadGame}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameOneMenu;
