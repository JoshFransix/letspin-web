import React, { useState, useEffect } from "react";
import GamePlay from "./GamePlay";
import getContractAddress from "../../util/getContractAddress";
import { RoomStatus } from "../../util/RoomStatus";
import { getCaractersInTheRoom } from "../../util/caracters";
import { BigNumber, ethers } from "ethers";
import UpMenu from "./UpMenu";
import {
  useActiveChain,
  useContract,
  useAddress,
  useContractEvents,
  useContractRead,
} from "@thirdweb-dev/react";
import abi from "../../constants/SpinTheWheelABI.json";
import { AnimateX, AnimateY } from "../Sprite";

const Game = ({ roomId, playAgain, showRules }) => {
  const contractAddress = getContractAddress();
  const { contract } = useContract(contractAddress, abi);
  const chain = useActiveChain();

  const userAddress = useAddress() || "";
  const [characters, setCharacters] = useState([
    "RedPunk",
    "Cyclops",
    "ToplessCap",
    "RedBlade",
    "LadyPink",
    "Cyber",
    "Cyborg",
    "Golden",
    "GreenIrokez",
    "GreenSoldier",
  ]);
  const [inRoomCharacters, setInRoomCharacters] = useState([]);
  const [twoAngle, setTwoAngle] = useState([55, 305]);
  const [threeAngle, setThreeAngle] = useState([0, 120, 240]);
  const [fiveAngle, setFiveAngle] = useState([0, 59, 132, 220, 300]);
  const [tenAngle, setTenAngle] = useState([
    0, 30, 60, 93, 140, 180, 220, 260, 300, 330,
  ]);
  const [destination, setDestination] = useState(0);
  const [roomStatus, setRoomStatus] = useState(-1);
  const [playersInTheRoom, setPlayersInTheRoom] = useState([]);
  const [roomSize, setRoomSize] = useState(2);
  const [winner, setWinner] = useState("");
  const [amountWin, setAmountWin] = useState(BigNumber.from(0));
  const [betForPlayer, setBetForPlayer] = useState(BigNumber.from(0));
  const [isLoadingGame, setIsLoadingGame] = useState(true);
  const [newPlayers, setNewPlayers] = useState([]);
  const [yourplayer, setYourPlayer] = useState();
  const [myCharacter, setMyCharacter] = useState("");

  const {
    data: roomInfoData,
    isLoading: isLoadingRoomInfo,
    refetch: refetchRoomInfo,
    isError,
  } = useContractRead(contract, "getRoomInfo", [roomId]);

  useEffect(() => {
    if (roomInfoData && roomInfoData.length > 0) {
      const roomInfo = roomInfoData;
      setRoomStatus(roomInfo.status);
      setPlayersInTheRoom(roomInfo.players);
      setRoomSize(Number(roomInfo.roomSize));
      setWinner(roomInfo.winner);
      setAmountWin(roomInfo.amountWin);
      setBetForPlayer(roomInfo.betForPlayer);
      // console.log(roomInfo);
      // console.log(userAddress);
      // console.log(winner);
    }
  }, [roomInfoData]);

  const randomNoRepeats = (array) => {
    var copy = array.slice(0);
    return function () {
      if (copy.length < 1) {
        copy = array.slice(0);
      }
      var index = Math.floor(Math.random() * copy.length);
      var item = copy[index];
      copy.splice(index, 1);
      return item;
    };
  };

  const createPlayers = (inRoom) => {
    // var chooseCharacter = randomNoRepeats(characters);
    // var inRoom = [3234, 324234, 34, 43, 35, 4545, 545, 454, 454, 45];
    var chooseTwoAngle = randomNoRepeats(twoAngle);
    var chooseThreeAngle = randomNoRepeats(threeAngle);
    var chooseFiveAngle = randomNoRepeats(fiveAngle);
    var chooseTenAngle = randomNoRepeats(tenAngle);

    let newArray = playersInTheRoom
      .map((player, index) => {
        const serverCharacter = inRoom.find(
          (character) => character.address === player
        );

        if (!serverCharacter) {
          console.warn("Character not found for player:", player);
          return null;
        }

        if (roomSize === 2) {
          return {
            character: characters[serverCharacter.characterId],
            player: player,
            angle: chooseTwoAngle(),
          };
        }
        if (roomSize === 3) {
          return {
            character: characters[serverCharacter.characterId],
            player: player,
            angle: chooseThreeAngle(),
          };
        }
        if (roomSize === 5) {
          return {
            character: characters[serverCharacter.characterId],
            player: player,
            angle: chooseFiveAngle(),
          };
        }
        if (roomSize === 10) {
          return {
            character: characters[serverCharacter.characterId],
            player: player,
            angle: chooseTenAngle(),
          };
        }
      })
      .filter((p) => p !== null);

    setNewPlayers(newArray);
    const myPlayer = newArray.find((player) => player.player === userAddress);
    // console.log(myPlayer);
    if (myPlayer) {
      setMyCharacter(myPlayer);
      setYourPlayer(myPlayer.character);
    }

    setTimeout(() => {
      setIsLoadingGame(false);
    }, 500);
  };

  const createWinner = () => {
    const mainWinner = newPlayers.find((player) => player.player === winner);
    const current = localStorage.getItem("currentValue");
    console.log(mainWinner);
    let winAngle = 0;
    if (mainWinner.angle === 0) {
      winAngle = 180 * 30;
      // console.log(winAngle);
      setDestination(winAngle);
      localStorage.setItem("destination", winAngle);
    } else {
      let winAngle = mainWinner.angle / 2 + 180 * 12;
      // winAngle = current + 180 - firstAngle + 180 * 12;
      console.log(winAngle);
      setDestination(winAngle);
      localStorage.setItem("destination", winAngle);
    }
  };

  // useEffect(() => {
  //   createPlayers();
  // }, []);
  useEffect(() => {
    if (playersInTheRoom.length > 0) {
      getCaractersInTheRoom(roomId)
        .then((r) => {
          setInRoomCharacters(r);
          // console.log(r);
          if (roomStatus === 1) {
            setTimeout(() => {
              createPlayers(r);
            }, 1000);
          }
        })
        .catch(console.error);
    }
  }, [refetchRoomInfo, roomStatus]);

  useEffect(() => {
    if (roomStatus === 2) {
      setTimeout(() => {
        createWinner();
      }, 2000);
    }
  }, [roomStatus]);

  // otherwise i refresh the data every 5 seconds
  useEffect(() => {
    if (refetchRoomInfo) {
      const interval = setInterval(() => {
        if (roomStatus !== RoomStatus.DONE) {
          refetchRoomInfo();
        } else clearInterval(interval);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [refetchRoomInfo, roomStatus]);

  return (
    <div className="relative">
      {isLoadingGame ? (
        <div className="absolute h-[470px] w-[345px] pl-1.5 pt-2 bg-black top-[20px] left-[5px] rounded-lg lgmd:h-[520px] lgmd:w-[305px] lgmd:top-[5px] lgmd:left-[17px]">
          <div className="relative lgmd:scale-[0.9] lgmd:absolute lgmd:top-0 lgmd:left-0">
            <UpMenu />
          </div>
          <div className="relative mt-[6rem]  ">
            <div className="h-[85px] w-[85px] relative left-[35%] top-[100px]">
              <AnimateX sprite="loadroom" className="h-full w-full" />
            </div>
            <div className="relative left-[1.5%] top-[200px]">
              <h3 className="text-center text-primary -ml-4 mb-1">
                Room is getting full
              </h3>
              {roomSize > 0 ? (
                <h3 className="absolute bottom-[13px] left-[50%] -translate-x-[50%] text-white -ml-4 mb-1">
                  {playersInTheRoom.length}/{roomSize}
                </h3>
              ) : (
                <h3 className="absolute bottom-[13px] left-[50%] -translate-x-[50%] text-white -ml-4 mb-1">
                  Loading...
                </h3>
              )}

              <div className="h-[52.8px] w-[323px] lgmd:w-[283px]">
                <AnimateY sprite="loadroombottom" className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <GamePlay
          characters={characters}
          showRules={showRules}
          size={roomSize}
          playAgain={playAgain}
          players={newPlayers}
          yourplayer={yourplayer}
          mycharacter={myCharacter}
          userAddress={userAddress}
          gameWinner={winner}
          destination={destination}
          threeAngle={threeAngle}
          twoAngle={twoAngle}
          fiveAngle={fiveAngle}
          tenAngle={tenAngle}
          amountWin={amountWin}
          BigNumber={BigNumber}
          ethers={ethers}
          chain={chain}
        />
      )}
    </div>
  );
};

export default Game;
