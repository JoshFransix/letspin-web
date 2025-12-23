import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useContractWrite, useContract, Web3Button } from "@thirdweb-dev/react";
import { ethers } from "ethers";
import getContractAddress from "../../util/getContractAddress";
import decodeThirdWebErrorMessage from "../../util/decodeThirdWebErrorMessage";
import { getRandomCaracterId } from "../../util/caracters";

const GiveIt = ({ roomSize, bet, abi, setRoomId }) => {
  const contractAddress = getContractAddress();
  const { contract } = useContract(contractAddress, abi);
  const { mutateAsync, error } = useContractWrite(contract, "placeBet");

  const handleSuccess = (events) => {
    sessionStorage.setItem("placeBetRecipt", JSON.stringify(events));
    for (const event of events) {
      if (event.event === "PlayerJoined") {
        const roomId = event.args.roomId || event.args[0]; // roomId is first arg
        console.log("Player joined room:", roomId?.toString());
        if (roomId) {
          setRoomId(roomId.toString());
        }
      }
    }
  };

  return (
    <div>
      {/* <h1
        onClick={() => setRoomId(2)}
        className="mt-4 hover-bg-primary cursor-pointer transition-element rounded-md text-center text-2xl py-2 border border-primary text-primary bg-secondary"
      >
        Give it to me
      </h1> */}
      {error && (
        <div className="bg-red-200" role="alert">
          <div>{decodeThirdWebErrorMessage(error)}</div>
        </div>
      )}
      <Web3Button
        contractAddress={contractAddress}
        contractAbi={abi}
        action={() =>
          mutateAsync({
            args: [roomSize, getRandomCaracterId()],
            overrides: {
              value: ethers.utils.parseEther(bet.toString()),
            },
          })
        }
        onSuccess={(out) => {
          console.log("Transaction successful:", out);
          const rec = out.receipt;
          if (rec && "events" in rec && rec.events) {
            handleSuccess(rec.events);
          } else if (out.logs) {
            // Fallback: parse logs if events not available
            console.log("Parsing logs:", out.logs);
            // Try to find PlayerJoined event in logs
            const playerJoinedTopic =
              "0x4db4a8b0252ab959abf4aaa5bf4459fcf8a3242b653421370c72c3beaaceb05f";
            const log = out.logs?.find(
              (l) => l.topics[0] === playerJoinedTopic
            );
            if (log) {
              // First indexed parameter (roomId) is in topics[1]
              const roomId = ethers.BigNumber.from(log.topics[1]);
              console.log("Room ID from logs:", roomId.toString());
              setRoomId(roomId.toString());
            }
          }
        }}
        className="text-primary mt-3 bg-secondary border border-primary"
        style={{ width: "100%" }}
      >
        Give it to me
      </Web3Button>
    </div>
  );
};

export default GiveIt;
