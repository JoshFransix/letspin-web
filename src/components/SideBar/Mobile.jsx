import React, { useState, useEffect } from "react";
import Hamburger from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.1. Burger Menu Button Pad/6.2.1_BurgerMenu_button_static_pad.png";
import HamburgerActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.1. Burger Menu Button Pad/6.2.1_BurgerMenu_button_push_pad.png";

// Games
import Games from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2_Games_button_static_long.png";
import GamesActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2_Games_push_opendropdown_long.png";

import GameOne from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.1. Games_1 Button Long/6.2.2.1_Games_1_button_static_long.png";
import GameOneActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.1. Games_1 Button Long/6.2.2.1_Games_1_button_push_long.png";

import GameTwo from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.2. Games_2 Button Long/6.2.2.2_Games_2_button_static_long.png";

import GameThree from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.3. Games_3 Button Long/6.2.2.3_Games_3_button_static_long.png";

// Wallet
import Wallet from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.3. Wallet Button Long/6.2.3_Wallet_button_static_long.png";
import WalletActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.3. Wallet Button Long/6.2.3_Wallet_button_push_long.png";
// Chain
import Chain from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.4. Chain Button Long/6.2.4_Chain_button_static_long.png";
import ChainActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.4. Chain Button Long/6.2.4_Chain_button_push_long.png";
// Nickname
import Nickname from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.5. Set Nickname Button Long/6.2.5_SetNick_button_static_long.png";
import NicknameActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.5. Set Nickname Button Long/6.2.5_SetNick_button_push_long.png";
// FAQ
import FAQ from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.6. FAQ Button Long/6.2.6_FAQ_button_static_long.png";
import FAQActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.6. FAQ Button Long/6.2.6_FAQ_button_push_long.png";
// DOCS
import Docs from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.7. DOCS Button Long/6.2.7_DOCS_button_static_long.png";
import DocsActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.7. DOCS Button Long/6.2.7_DOCS_button_push_long.png";
// Leaderboard
import LeaderBoard from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.8. Leaderboard Button Long/6.2.8_Leaderboard_button_static_long.png";
import LeaderBoardActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.8. Leaderboard Button Long/6.2.8_Leaderboard_button_push_long.png";
// Twitter
import Twitter from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.9. Twitter Button Long/6.2.9_X_button_static_long.png";
import TwitterActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.9. Twitter Button Long/6.2.9_X_button_push_long.png";
// Discord
import Discord from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.10. Discord Button Long/6.2.10_Discord_button_static_long.png";
import DiscordActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.10. Discord Button Long/6.2.10_Discord_button_push_long.png";
// Telegram
import Telegram from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.11. Telegram Button Long/6.2.11_Telegram_button_static_long.png";
import TelegramActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.11. Telegram Button Long/6.2.11_Telegram_button_push_long.png";
import PolygonLogo from "../../assets/polygon-matic-logo.png";

import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

const Mobile = ({
  showMenu,
  setShowMenu,
  setShowFaq,
  myNickname,
  openNickname,
}) => {
  const address = useAddress();

  // MenuOpen
  const [hamburger, setHamburger] = useState(Hamburger);
  const [games, setGames] = useState(Games);
  const [gameOne, setGameOne] = useState(GameOne);
  const [wallet, setWallet] = useState(Wallet);
  const [chain, setChain] = useState(Chain);
  const [nickname, setNickname] = useState(Nickname);
  const [faq, setFaq] = useState(FAQ);
  const [docs, setDocs] = useState(Docs);
  const [leaderBoard, setLeaderboard] = useState(LeaderBoard);
  const [twitter, setTwitter] = useState(Twitter);
  const [discord, setDiscord] = useState(Discord);
  const [telegram, setTelegram] = useState(Telegram);

  return (
    <div>
      <div className="absolute top-[15px] left-0 z-[60]">
        <img
          onMouseEnter={() => setHamburger(HamburgerActive)}
          onMouseOut={() => setHamburger(Hamburger)}
          src={hamburger}
          alt="Hamburger"
          className="cursor-pointer"
          onClick={() => setShowMenu(!showMenu)}
        />
      </div>

      <div
        className={
          showMenu
            ? "transition-element absolute top-[20px] -left-[18px] z-[60] mt-6 scale-[90%] translate-x-0"
            : "transition-element absolute top-[20px] -left-[18px] z-[60] mt-6 scale-[90%] -translate-x-[100%]"
        }
      >
        <div className="select-none relative mt-2 transition">
          <img
            onMouseEnter={() => setGames(GamesActive)}
            onMouseOut={() => setGames(Games)}
            className="transition"
            src={games}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setGames(GamesActive)}
            onMouseOut={() => setGames(Games)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            GAMES
          </h3>
        </div>
        <div className="relative -mt-1 transition cursor-pointer">
          <img
            onMouseEnter={() => setGameOne(GameOneActive)}
            onMouseOut={() => setGameOne(GameOne)}
            src={gameOne}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setGameOne(GameOneActive)}
            onMouseOut={() => setGameOne(GameOne)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Spin Game
          </h3>
        </div>
        <div className="relative opacity-60 no-select">
          <img src={GameTwo} alt="Anaki Text" />
          <h3 className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl">
            Coin Flip
          </h3>
        </div>
        <div className="relative opacity-60 no-select">
          <img src={GameThree} alt="Anaki Text" />
          <h3 className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl">
            Dice Game
          </h3>
        </div>

        {address ? (
          <ConnectWallet
            detailsBtn={() => {
              return (
                <div className="relative mt-2 cursor-pointer">
                  <img
                    onMouseEnter={() => setWallet(WalletActive)}
                    onMouseOut={() => setWallet(Wallet)}
                    src={wallet}
                    alt="Anaki Text"
                  />
                  <h3
                    onMouseEnter={() => setWallet(WalletActive)}
                    onMouseOut={() => setWallet(Wallet)}
                    className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
                  >
                    WALLET
                  </h3>
                </div>
              );
            }}
          />
        ) : (
          <div
            onMouseEnter={() => setWallet(WalletActive)}
            onMouseOut={() => setWallet(Wallet)}
            className="relative mt-2"
          >
            <div
              onMouseEnter={() => setWallet(WalletActive)}
              onMouseOut={() => setWallet(Wallet)}
              className="absolute top-0 left-0 w-full z-[100]"
            >
              <ConnectWallet
                onMouseEnter={() => setWallet(WalletActive)}
                onMouseOut={() => setWallet(Wallet)}
                style={{ width: "100%", padding: "12px 0", opacity: 0 }}
              />
            </div>
            <div
              onMouseEnter={() => setWallet(WalletActive)}
              onMouseOut={() => setWallet(Wallet)}
              className="relative top-0 left-0 cursor-pointer z-[3] opacity-1"
            >
              <img src={wallet} alt="Anaki Text" />
              <h3
                onMouseEnter={() => setWallet(WalletActive)}
                onMouseOut={() => setWallet(Wallet)}
                className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
              >
                WALLET
              </h3>
            </div>
          </div>
        )}

        <div className="relative mt-2 cursor-pointer">
          <img
            onMouseEnter={() => setChain(ChainActive)}
            onMouseOut={() => setChain(Chain)}
            src={chain}
            alt="Anaki Text"
          />
          <div
            onMouseEnter={() => setChain(ChainActive)}
            onMouseOut={() => setChain(Chain)}
            className="cursor-pointer absolute w-[35px] h-[35px] rounded-full p-1 bg-white top-1 left-3"
          >
            <img
              onMouseEnter={() => setChain(ChainActive)}
              onMouseOut={() => setChain(Chain)}
              src={PolygonLogo}
            />
          </div>
          <h3
            onMouseEnter={() => setChain(ChainActive)}
            onMouseOut={() => setChain(Chain)}
            className="absolute bottom-[6px] ml-[4.5rem] left-0 text-[#01FD74] text-2xl"
          >
            Polygon Chain
          </h3>
        </div>
        <div className="relative mt-2 cursor-pointer">
          <img
            onClick={() => openNickname(true)}
            onMouseEnter={() => setNickname(NicknameActive)}
            onMouseOut={() => setNickname(Nickname)}
            src={nickname}
            alt="Anaki Text"
          />
          <div className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl">
            {myNickname && (
              <h3
                onClick={() => openNickname(true)}
                onMouseEnter={() => setNickname(NicknameActive)}
                onMouseOut={() => setNickname(Nickname)}
              >
                {myNickname || ""}
              </h3>
            )}
            {!myNickname && (
              <h3
                onClick={() => openNickname(true)}
                onMouseEnter={() => setNickname(NicknameActive)}
                onMouseOut={() => setNickname(Nickname)}
                // className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
              >
                Set Nickname
              </h3>
            )}
          </div>
        </div>
        <div className="relative mt-2 cursor-pointer">
          <img
            onClick={() => setShowFaq(true)}
            onMouseEnter={() => setFaq(FAQActive)}
            onMouseOut={() => setFaq(FAQ)}
            src={faq}
            alt="Anaki Text"
          />
          <h3
            onClick={() => setShowFaq(true)}
            onMouseEnter={() => setFaq(FAQActive)}
            onMouseOut={() => setFaq(FAQ)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            FAQ
          </h3>
        </div>
        {/* <div className="relative mt-2 cursor-pointer">
          <img
            onMouseEnter={() => setDocs(DocsActive)}
            onMouseOut={() => setDocs(Docs)}
            src={docs}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setDocs(DocsActive)}
            onMouseOut={() => setDocs(Docs)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Docs
          </h3>
        </div>
        <div className="relative mt-2 cursor-pointer">
          <img
            onMouseEnter={() => setLeaderboard(LeaderBoardActive)}
            onMouseOut={() => setLeaderboard(LeaderBoard)}
            src={leaderBoard}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setLeaderboard(LeaderBoardActive)}
            onMouseOut={() => setLeaderboard(LeaderBoard)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Leaderboard
          </h3>
        </div> */}
        <div className="relative mt-2 cursor-pointer">
          <img
            onMouseEnter={() => setTwitter(TwitterActive)}
            onMouseOut={() => setTwitter(Twitter)}
            src={twitter}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setTwitter(TwitterActive)}
            onMouseOut={() => setTwitter(Twitter)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Twitter
          </h3>
        </div>
        <div className="relative cursor-pointer">
          <img
            onMouseEnter={() => setDiscord(DiscordActive)}
            onMouseOut={() => setDiscord(Discord)}
            src={discord}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setDiscord(DiscordActive)}
            onMouseOut={() => setDiscord(Discord)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Discord
          </h3>
        </div>
        <div className="relative cursor-pointer">
          <img
            onMouseEnter={() => setTelegram(TelegramActive)}
            onMouseOut={() => setTelegram(Telegram)}
            src={telegram}
            alt="Anaki Text"
          />
          <h3
            onMouseEnter={() => setTelegram(TelegramActive)}
            onMouseOut={() => setTelegram(Telegram)}
            className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl"
          >
            Telegram
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Mobile;
