import React, { useState, useEffect } from "react";

// Games
import Games from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1_Games_button_static_mobile.png";
import GamesActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1_Games_button_push_opendropdown_mobile.png";

import GameOne from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1.1. Games_1 Button/6.1.1.1_Games_1_button_static_mobile.png";
import GameOneActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1.1. Games_1 Button/6.1.1.1_Games_1_button_push_mobile.png";

import GameTwo from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1.2. Games_2 Button/6.1.1.2_Games_2_button_static_mobile.png";

import GameThree from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.1. Games Button/6.1.1.3. Games_3 Button/6.1.1.3_Games_3_button_static_mobile.png";

// Wallet
import Wallet from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.2. Wallet Button/6.1.2_Wallet_button_static_mobile.png";
import WalletActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.2. Wallet Button/6.1.2_Wallet_button_push_mobile.png";
// Chain
import Chain from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.3. Chain Button/6.1.3_Chain_button_static_mobile.png";
import ChainActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.3. Chain Button/6.1.3_Chain_button_push_mobile.png";
// Nickname
import Nickname from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.4. Set Nickname Button/6.1.4_SetNick_button_static_mobile.png";
import NicknameActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.4. Set Nickname Button/6.1.4_SetNick_button_push_mobile.png";
// FAQ
import FAQ from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.5. FAQ Button/6.1.5_FAQ_button_static_mobile.png";
import FAQActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.5. FAQ Button/6.1.5_FAQ_button_push_mobile.png";
// DOCS
import Docs from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.6. DOCS Button/6.1.6_DOCS_button_static_mobile.png";
import DocsActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.6. DOCS Button/6.1.6_DOCS_button_push_mobile.png";
// Leaderboard
import LeaderBoard from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.7. Leaderboard Button/6.1.7_Leaderboard_button_static_mobile.png";
import LeaderBoardActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.7. Leaderboard Button/6.1.7_Leaderboard_button_push_mobile.png";
// Twitter
import TwitterInGame from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.8. X-Twitter Button/6.1.8_X_button_static_mobile.png";
import TwitterInGameActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.8. X-Twitter Button/6.1.8_X_button_push_mobile.png";
// Discord
import DiscordInGame from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.9. Discord Button/6.1.9_Discord_button_static_mobile.png";
import DiscordInGameActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.9. Discord Button/6.1.9_Discord_button_push_mobile.png";
// Telegram
import TelegramInGame from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.10. Telegram Button/6.1.10_Telegram_button_static_mobile.png";
import TelegramInGameActive from "../../assets/Web/6. Menu/6.1. Mobile Phone Menu/6.1.10. Telegram Button/6.1.10_Telegram_button_push_mobile.png";
import PolygonLogo from "../../assets/polygon-matic-logo.png";

import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

const InGame = ({ showMenu, setShowFaq, showNickname, myNickname }) => {
  const address = useAddress();

  // MenuOpen
  const [games, setGames] = useState(Games);
  const [gameOne, setGameOne] = useState(GameOne);
  const [wallet, setWallet] = useState(Wallet);
  const [chain, setChain] = useState(Chain);
  const [nickname, setNickname] = useState(Nickname);
  const [faq, setFaq] = useState(FAQ);
  const [docs, setDocs] = useState(Docs);
  const [leaderBoard, setLeaderboard] = useState(LeaderBoard);
  const [twitter, setTwitter] = useState(TwitterInGame);
  const [discord, setDiscord] = useState(DiscordInGame);
  const [telegram, setTelegram] = useState(TelegramInGame);
  return (
    <div>
      <div
        className={
          showMenu
            ? "transition-element relative z-[60]  scale-[95%] sm:translate-x-0 sm:opacity-100 bg-black w-full pt-1 pl-[1.8rem] pb-[40%]"
            : "transition-element relative z-[60] scale-[95%] sm:-translate-x-[10%] sm:opacity-0 sm:pointer-events-none sm:select-none pt-1 pl-[1.8rem] pb-[40%]"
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
        <div className="relative opacity-60 no-select ml-[1.8%]">
          <img src={GameTwo} alt="Anaki Text" />
          <h3 className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl">
            Coin Flip
          </h3>
        </div>
        <div className="relative opacity-60 no-select ml-[1.8%]">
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
            onClick={showNickname}
            onMouseEnter={() => setNickname(NicknameActive)}
            onMouseOut={() => setNickname(Nickname)}
            src={nickname}
            alt="Anaki Text"
          />
          <div className="absolute bottom-[6px] ml-[4.7rem] left-0 text-[#01FD74] text-2xl">
            {myNickname && (
              <h3
                onClick={showNickname}
                onMouseEnter={() => setNickname(NicknameActive)}
                onMouseOut={() => setNickname(Nickname)}
              >
                {myNickname || ""}
              </h3>
            )}
            {!myNickname && (
              <h3
                onClick={showNickname}
                onMouseEnter={() => setNickname(NicknameActive)}
                onMouseOut={() => setNickname(Nickname)}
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
        </div> */}
        {/* <div className="relative mt-2 cursor-pointer">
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
        <div className="flex items-center">
          <div className="relative mt-2 cursor-pointer">
            <img
              onMouseEnter={() => setTwitter(TwitterInGameActive)}
              onMouseOut={() => setTwitter(TwitterInGame)}
              src={twitter}
              alt="Anaki Text"
            />
          </div>
          <div className="relative mt-2 cursor-pointer">
            <img
              onMouseEnter={() => setDiscord(DiscordInGameActive)}
              onMouseOut={() => setDiscord(DiscordInGame)}
              src={discord}
              alt="Anaki Text"
            />
          </div>
          <div className="relative mt-2 cursor-pointer">
            <img
              onMouseEnter={() => setTelegram(TelegramInGameActive)}
              onMouseOut={() => setTelegram(TelegramInGame)}
              src={telegram}
              alt="Anaki Text"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InGame;
