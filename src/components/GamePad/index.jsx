import React, { useRef, useEffect, useState } from "react";
import Machine from "./Machine";
import Game from "./Game";
import Background from "../MenuSelect/Background";
import WalletConnect from "../MenuSelect/WalletConnect";
import BottomMenu from "../MenuSelect/BottomMenu";
import Discord from "../MenuSelect/Tabs/Discord";
import GameOne from "../MenuSelect/Tabs/GameOne";
import GameTwo from "../MenuSelect/Tabs/GameTwo";
import GameOneMenu from "../MenuSelect/GameOneMenu";
import InGameMenu from "../SideBar/InGame";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

const GamePad = ({
  showWebMenu,
  setShowWebMenu,
  setShowFaq,
  showRules,
  showNickname,
  myNickname,
}) => {
  const ref = useRef(null);
  const address = useAddress();
  const [gameOne, setGameOne] = useState(false);
  const [gameoneStart, setGameoneStart] = useState(false);
  const [players, setPlayers] = useState(3);
  const [roomId, setRoomId] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  const [nextSession, setNextSession] = useState(false);
  const [errorMessage, setShowError] = useState(false);

  const scroll = (scrollOffset) => {
    ref.current.scrollLeft += scrollOffset;
  };

  const checkPlay = () => {
    if (address) {
      setGameOne(true);
    } else {
      setShowError(true);
    }
  };
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setShowError(false);
  };

  const playAgain = () => {
    setGameOne(true);
    setGameoneStart(false);
  };

  const handleGameOneStart = (roomId, chosenGame) => {
    // setPlayers(chosenGame);
    setGameoneStart(true);
    setRoomId(roomId);
  };
  return (
    <div className="absolute -top-[50px] left-[49%] z-[35] scale-[0.85] -translate-x-[50%] lg:scale-[0.95] lg:-top-[20px]  md:z-[50]">
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "left" }}
        open={errorMessage}
        autoHideDuration={5000}
        onClose={handleClose}
      >
        <Alert
          onClose={handleClose}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Please connect your wallet
        </Alert>
      </Snackbar>
      <div className="md:relative md:w-[470px] md:h-screen md:top-[0%] md:right-0 ">
        <Machine
          toggleMenu={() => setShowMenu(!showMenu)}
          showWebMenu={showWebMenu}
          setShowWebMenu={() => setShowWebMenu(!showWebMenu)}
          setShowFaq={(value) => setShowFaq(value)}
        />
      </div>

      <div className="absolute top-[95px] left-[70px] scale-95 w-full h-full lg:scale-[0.9] lg:top-[71px] lg:left-[54px] lgmd:left-[10%] gameScale md:mt-[3rem]">
        <div
          className={`hidden sm:block -mt-[3%] absolute ${
            showMenu ? "z-[1000]" : "z-0"
          }`}
        >
          <InGameMenu
            showMenu={showMenu}
            setShowFaq={(value) => setShowFaq(value)}
            showNickname={showNickname}
            myNickname={myNickname}
          />
        </div>
        {!gameOne && !gameoneStart && (
          <div className="lg:mt-3">
            <div className="absolute z-[-1] top-0 left-0 w-full h-full lgsm:w-5/6  ">
              <Background />
            </div>
            <div className="md:relative md:left-[7.7%]">
              <WalletConnect />
              <div
                ref={ref}
                className="pl-9 w-[315px] h-[350px] flex flex-row flex-nowrap overflow-hidden relative top-[80px] left-[20px] lgmd:w-[330px] lgsm:w-[300px] lgsm:left-0"
              >
                {nextSession ? (
                  <div className=" ">
                    <Discord />
                  </div>
                ) : (
                  <div className=" ">
                    <GameOne play={checkPlay} />
                  </div>
                )}

                <div className="no-select">
                  <GameTwo />
                </div>
                <div className="no-select">
                  <GameTwo />
                </div>
              </div>
              <div className="bottom-[38%] left-[12%]  absolute scale-[70%] lg:bottom-[31%] lgsm:left-[9%] md:top-[450px] md:-ml-[10px]">
                <BottomMenu
                  showRules={showRules}
                  scrollLeft={() => scroll(-245)}
                  scrollRight={() => scroll(245)}
                />
              </div>
            </div>
          </div>
        )}
        <div className="md:relative md:left-[4.5%]">
          {gameOne && !gameoneStart && (
            <div>
              <GameOneMenu
                showRules={showRules}
                loadGame={handleGameOneStart}
                goToMenu={() => setGameOne(false)}
              />
            </div>
          )}
          {gameoneStart && (
            <Game roomId={roomId} playAgain={playAgain} showRules={showRules} />
          )}
        </div>
      </div>
    </div>
  );
};

export default GamePad;
