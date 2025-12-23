import React, { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import getNickname from "../util/nickname";
import { useContractWrite, useContract, Web3Button } from "@thirdweb-dev/react";
import getContractAddress from "../util/getContractAddress";
import abi from "../constants/SpinTheWheelABI.json";
import Modal from "../assets/Web/5. Pop Ups/5.1. Mobile Phone version Pop Ups/5.1.3. Set Nickname Pop Up Mobile/5.1.3.2. Set Nickname Base Window Animation_2 Mobile/5.1.3.2_SetNickname_BaseWindow_Animation_2_Mobile_frame012.png";

const SetNickname = ({ update, open, close }) => {
  const contractAddress = getContractAddress();
  const { contract } = useContract(contractAddress, abi);

  const [myName, setMyName] = useState("");

  const [myNickname, setMyNickname] = useState("");
  const [showNickname, setShowNickname] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);

  const buttonStyle = {
    background: isHovered ? "rgba(1,253,116,0.5)" : "rgba(1,253,116,0.2)",
    width: "100%",
  };

  const setGottenName = () => {
    if (!myName) {
      setIsEmpty(true);
    } else {
      window.localStorage.setItem("nickname", myName);
      update();
      close();
    }
  };

  const getMyNickname = () => {
    const nickname = localStorage.getItem("nickname") || "";
    setMyName(nickname);
  };

  useEffect(() => {
    getMyNickname();
  }, []);
  const { mutateAsync, error } = useContractWrite(contract, "setMyNickName");
  return (
    <div>
      <Dialog open={open} onClose={close}>
        {/* <img src={Modal} alt="SetNickname Modal" /> */}
        <div className="bg-secondary border border-primary w-[400px] h-full p-1 sm:w-full">
          <h3 className="border border-primary rounded-sm text-center text-2xl w-full text-primary sm:text-base">
            Set your name
          </h3>
          <div className="border border-primary rounded-sm p-2">
            <input
              name="nickname"
              className=" text-[#01FD74] px-2 w-full placeholder-[#01FD74] placeholder-opacity-60 rounded-sm py-2 text-center bg-transparent outline-none border border-primary sm:text-sm"
              type="text"
              placeholder="Your_new_wallet_name"
              value={myName}
              onChange={(e) => setMyName(e.target.value)}
            />
            {isEmpty && (
              <p className="text-xs text-red-300 text-center mt-2">
                Nickname cannot be empty
              </p>
            )}
          </div>
          <div>
            <button
              onClick={setGottenName}
              className="w-full py-[11px] rounded-lg text-primary bg-[rgba(1,253,116,0.1)] transition-element mt-2 border border-primary hover-bg-primary"
            >
              ok
            </button>
          </div>

          {/* {myName ? (
            <Web3Button
              style={{
                background: "rgba(1,253,116,0.5)",
                width: "100%",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseOut={() => setIsHovered(false)}
              contractAddress={contractAddress}
              contractAbi={abi}
              action={() =>
                mutateAsync({
                  args: [myName],
                })
              }
              onSuccess={(out) => {
                setGottenName();
              }}
              className="w-[200px] rounded-sm text-primary  transition-element mt-2 border border-primary"
            >
              ok
            </Web3Button>
          ) : (
            <button className="w-full py-[11px] pointer-events-none rounded-lg text-primary bg-[rgba(1,253,116,0.1)] transition-element mt-2 border border-primary">
              ok
            </button>
          )} */}
        </div>
      </Dialog>
    </div>
  );
};

export default SetNickname;
