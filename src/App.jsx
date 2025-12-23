import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import Background from "./components/Background";
import SideBarWeb from "./components/SideBar/Web";
import SideBarMobile from "./components/SideBar/Mobile";
import GamePad from "./components/GamePad/index";
import FAQModal from "./components/FAQ";
import NicknameModal from "./components/SetNickname";
import SpinGameRules from "./components/SpinGameRules";

const App = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [myNickname, setMyName] = useState("");
  const [dialog, setDialog] = useState(false);

  const getMyNickname = () => {
    const nickname = localStorage.getItem("nickname") || "";
    setMyName(nickname);
  };

  useEffect(() => {
    getMyNickname();
  }, []);
  return (
    <div id="App">
      <NicknameModal
        update={() => getMyNickname()}
        open={dialog}
        close={() => setDialog(false)}
      />
      <FAQModal open={showFaq} close={() => setShowFaq(false)} />
      <SpinGameRules open={showRules} close={() => setShowRules(false)} />

      <div className="no-scroll">
        <Background />
      </div>
      <div className="transition-element lgsm:hidden">
        <SideBarWeb
          myNickname={myNickname}
          openNickname={(value) => setDialog(value)}
          setShowFaq={(value) => setShowFaq(value)}
          showMenu={showMenu}
          setShowMenu={(value) => setShowMenu(value)}
        />
      </div>
      <div className="transition-element sidebarMobile">
        <SideBarMobile
          myNickname={myNickname}
          openNickname={(value) => setDialog(value)}
          setShowFaq={(value) => setShowFaq(value)}
          showMenu={showMenu}
          setShowMenu={(value) => setShowMenu(value)}
        />
      </div>
      <div className=" lg:w-full lg:top-0 lg:left-0">
        <GamePad
          showNickname={() => setDialog(true)}
          myNickname={myNickname}
          showRules={() => setShowRules(true)}
          setShowFaq={(value) => setShowFaq(value)}
          showWebMenu={showMenu}
          setShowWebMenu={(value) => setShowMenu(value)}
        />
      </div>
    </div>
  );
};

export default App;
