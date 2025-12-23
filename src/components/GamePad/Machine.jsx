import React, { useState } from "react";
import SlotMachine from "../../assets/Web/1. Slot Machine/1.2. PC & Pad Slot Machine/1.2_Helpfull.png";
import SlotMachineMobile from "../../assets/Web/1. Slot Machine/1.1. Mobile Phone Slot Machine/1.1_Helpfull.png";
// Burger Menu
import BurgerMenu from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.1. DM Burger Menu Button/2.1.1_DM_BurgerMenu_button_static.png";
import BurgerMenuPush from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.1. DM Burger Menu Button/2.1.1_DM_BurgerMenu_button_push.png";
// Wallet
import Wallet from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.2. DM Wallet Button/2.1.2_DM_Wallet_button_static.png";
import WalletPush from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.2. DM Wallet Button/2.1.2_DM_Wallet_button_push.png";
// FAQ
import FAQ from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.3. DM FAQ Button/2.1.3_DM_FAQ_button_static.png";
import FAQPush from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.3. DM FAQ Button/2.1.3_DM_FAQ_button_push.png";

import Joystick from "../../assets/Web/2. Down Menu/2.1. Mobile Phone Down Menu/2.1.4. Joystick/2.1.4_Joystick_static_frame000.png";

import GamePadOld from "../GamePadOld";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

const Machine = ({ toggleMenu, showWebMenu, setShowWebMenu, setShowFaq }) => {
  const address = useAddress();
  const [burger, setBurger] = useState(BurgerMenu);
  const [wallet, setWallet] = useState(Wallet);
  const [faq, setFaq] = useState(FAQ);

  const switchMenu = () => {
    toggleMenu();
    setShowWebMenu();
  };

  return (
    <div className="w-full relative">
      <img
        src={SlotMachine}
        alt="Slot Machine"
        className="no-select relative z-[30] lg:h-screen lgmd:hidden"
      />
      <div className="">
        <img
          src={SlotMachineMobile}
          alt="Slot Machine"
          className="no-select relative z-[30] lg:min-h-screen hidden lgmd:block "
        />
      </div>
      <div className="lg:relative lg:ml-2 z-[35]">
        <img
          onClick={switchMenu}
          onMouseDown={() => setBurger(BurgerMenuPush)}
          onMouseUp={() => setBurger(BurgerMenu)}
          src={burger}
          alt="MenuButton"
          className="z-[35] cursor-pointer w-max h-max absolute bottom-[93px] left-[42px] md:left-[6%] md:bottom-[85px]"
        />
        <div className="z-[35] cursor-pointer w-max h-max absolute bottom-[93px] left-[130px] md:left-[110px] md:bottom-[85px]">
          {address ? (
            <div
              onMouseDown={() => setWallet(WalletPush)}
              onMouseUp={() => setWallet(Wallet)}
            >
              <ConnectWallet
                detailsBtn={() => {
                  return (
                    <div className="relative">
                      <span>
                        <img src={wallet} alt="MenuButton" />
                      </span>
                    </div>
                  );
                }}
              />
            </div>
          ) : (
            <div
              onMouseDown={() => setWallet(WalletPush)}
              onMouseUp={() => setWallet(Wallet)}
              className="relative"
            >
              <div className="absolute top-5 left-0 z-[10]">
                <ConnectWallet
                  onMouseDown={() => setWallet(WalletPush)}
                  onMouseUp={() => setWallet(Wallet)}
                  style={{ opacity: 0 }}
                />
              </div>
              <div className="relative z-[1]">
                <img
                  onMouseDown={() => setWallet(WalletPush)}
                  onMouseUp={() => setWallet(Wallet)}
                  src={wallet}
                  alt="MenuButton"
                />
              </div>
            </div>
          )}
        </div>
        <img
          onClick={() => setShowFaq(true)}
          onMouseDown={() => setFaq(FAQPush)}
          onMouseUp={() => setFaq(FAQ)}
          src={faq}
          alt="MenuButton"
          className="z-[35] cursor-pointer w-max h-max absolute bottom-[93px] left-[218px] md:left-[190px] md:bottom-[85px]"
        />
        <img
          src={Joystick}
          alt="MenuButton"
          className="z-[35] cursor-pointer w-max h-max absolute bottom-[103px] left-[356px] md:left-[323px] md:bottom-[95px]"
        />
      </div>
    </div>
  );
};

export default Machine;
