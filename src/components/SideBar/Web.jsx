import React, { useState, useEffect } from "react";
import AnakiText from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.1. Close_Open UP Menu PC/6.3.1.1. Close_Open UP Menu Long PC/6.3.1.1_Close_OpenMenu_button_static_long_pc.png";
import AnakiTextActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.1. Close_Open UP Menu PC/6.3.1.1. Close_Open UP Menu Long PC/6.3.1.1_Close_OpenMenu_button_select_long_pc.png";
import AnakiTextShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.1. Close_Open UP Menu PC/6.3.1.2. Close_Open UP Menu Short PC/6.3.1.2_Close_OpenMenu_button_static_short_pc.png";
import AnakiTextShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.1. Close_Open UP Menu PC/6.3.1.2. Close_Open UP Menu Short PC/6.3.1.2_Close_OpenMenu_button_select_short_pc.png";
// Games
import Games from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2_Games_button_static_long.png";
import GamesActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2_Games_push_opendropdown_long.png";
import GamesShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.1. Games Button/6.3.2.1.2. Games Button Short/6.3.2.1.2_Games_button_static_short.png";
import GamesShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.1. Games Button/6.3.2.1.2. Games Button Short/6.3.2.1.2_Games_button_select_short.png";

import GameOne from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.1. Games_1 Button Long/6.2.2.1_Games_1_button_static_long.png";
import GameOneActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.1. Games_1 Button Long/6.2.2.1_Games_1_button_push_long.png";
import GameOneShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.2. Games_1 Button/6.3.2.2.2. Games_1 Button Short/6.3.2.2.2_Games_1_button_static_short.png";
import GameOneShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.2. Games_1 Button/6.3.2.2.2. Games_1 Button Short/6.3.2.2.2_Games_1_button_select_short.png";

import GameTwo from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.2. Games_2 Button Long/6.2.2.2_Games_2_button_static_long.png";
import GameTwoShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.3. Games_2 Button/6.3.2.3.2. Games_2 Button Short/6.3.2.3.2_Games_2_button_static_short.png";

import GameThree from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.2. Games Button Long/6.2.2.3. Games_3 Button Long/6.2.2.3_Games_3_button_static_long.png";
import GameThreeShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.2. Games Buttons/6.3.2.4. Games_3 Button/6.3.2.4.2. Games_3 Button Short/6.3.2.4.2_Games_3_button_static_short.png";

// Wallet
import Wallet from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.3. Wallet Button Long/6.2.3_Wallet_button_static_long.png";
import WalletActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.3. Wallet Button Long/6.2.3_Wallet_button_push_long.png";
import WalletShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.3. Wallet Button/6.3.3.2. Wallet Button Short/6.3.3.2_Wallet_button_static_short.png";
import WalletShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.3. Wallet Button/6.3.3.2. Wallet Button Short/6.3.3.2_Wallet_button_select_short.png";
// Chain
import Chain from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.4. Chain Button Long/6.2.4_Chain_button_static_long.png";
import ChainActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.4. Chain Button Long/6.2.4_Chain_button_push_long.png";
import ChainShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.4. Chain Button/6.3.4.2. Chain ButtonShort/6.3.4.2_Chain_button_static_short.png";
import ChainShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.4. Chain Button/6.3.4.2. Chain ButtonShort/6.3.4.2_Chain_button_select_short.png";
// Nickname
import Nickname from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.5. Set Nickname Button Long/6.2.5_SetNick_button_static_long.png";
import NicknameActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.5. Set Nickname Button Long/6.2.5_SetNick_button_push_long.png";
import NicknameShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.5. Set Nickname Button/6.3.5.2. Set Nickname Button Short/6.3.5.2_SetNick_button_static_short.png";
import NicknameShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.5. Set Nickname Button/6.3.5.2. Set Nickname Button Short/6.3.5.2_SetNick_button_select_short.png";
// FAQ
import FAQ from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.6. FAQ Button Long/6.2.6_FAQ_button_static_long.png";
import FAQActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.6. FAQ Button Long/6.2.6_FAQ_button_push_long.png";
import FAQShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.6. FAQ Button/6.3.6.2. FAQ Button Short/6.3.6.2_FAQ_button_static_short.png";
import FAQShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.6. FAQ Button/6.3.6.2. FAQ Button Short/6.3.6.2_FAQ_button_select_short.png";
// DOCS
import Docs from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.7. DOCS Button Long/6.2.7_DOCS_button_static_long.png";
import DocsActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.7. DOCS Button Long/6.2.7_DOCS_button_push_long.png";
import DocsShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.7. DOCS Button/6.3.7.2. DOCS Button  Short/6.3.7.2_DOCS_button_static_short.png";
import DocsShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.7. DOCS Button/6.3.7.2. DOCS Button  Short/6.3.7.2_DOCS_button_select_short.png";
// Leaderboard
import LeaderBoard from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.8. Leaderboard Button Long/6.2.8_Leaderboard_button_static_long.png";
import LeaderBoardActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.8. Leaderboard Button Long/6.2.8_Leaderboard_button_push_long.png";
import LeaderBoardShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.8. Leaderboard Button/6.3.8.2. Leaderboard Button Short/6.3.8.2_Leaderboard_button_static_short.png";
import LeaderBoardShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.8. Leaderboard Button/6.3.8.2. Leaderboard Button Short/6.3.8.2_Leaderboard_button_select_short.png";
// Twitter
import Twitter from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.9. Twitter Button Long/6.2.9_X_button_static_long.png";
import TwitterActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.9. Twitter Button Long/6.2.9_X_button_push_long.png";
import TwitterShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.9. Twitter Button/6.3.9.2. Twitter Button Short/6.3.9.2_X_button_static_short.png";
import TwitterShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.9. Twitter Button/6.3.9.2. Twitter Button Short/6.3.9.2_X_button_select_short.png";
// Discord
import Discord from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.10. Discord Button Long/6.2.10_Discord_button_static_long.png";
import DiscordActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.10. Discord Button Long/6.2.10_Discord_button_push_long.png";
import DiscordShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.10. Discord Button/6.3.10.2. Discord Button Short/6.3.10.2_Discord_static_short.png";
import DiscordShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.10. Discord Button/6.3.10.2. Discord Button Short/6.3.10.2_Discord_select_short.png";
// Telegram
import Telegram from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.11. Telegram Button Long/6.2.11_Telegram_button_static_long.png";
import TelegramActive from "../../assets/Web/6. Menu/6.2. Pad Menu/6.2.11. Telegram Button Long/6.2.11_Telegram_button_push_long.png";
import TelegramShort from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.11. Telegram Button/6.3.11.2. Telegram Button Short/6.3.11.2_Telegram_static_short.png";
import TelegramShortActive from "../../assets/Web/6. Menu/6.3. PC Menu (same Pad version)/6.3.11. Telegram Button/6.3.11.2. Telegram Button Short/6.3.11.2_Telegram_select_short.png";
import PolygonLogo from "../../assets/polygon-matic-logo.png";

import Tooltip from "@mui/material/Tooltip";
import NicknameModal from "../SetNickname";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";

const Web = ({
  showMenu,
  setShowMenu,
  setShowFaq,
  myNickname,
  openNickname,
}) => {
  const address = useAddress();

  // MenuOpen
  const [anakiText, setAnakiText] = useState(AnakiText);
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

  // MenuClose
  const [anakiTextShort, setAnakiTextShort] = useState(AnakiTextShort);
  const [gamesShort, setGamesShort] = useState(GamesShort);
  const [gameOneShort, setGameOneShort] = useState(GameOneShort);
  const [walletShort, setWalletShort] = useState(WalletShort);
  const [chainShort, setChainShort] = useState(ChainShort);
  const [nicknameShort, setNicknameShort] = useState(NicknameShort);
  const [faqShort, setFaqShort] = useState(FAQShort);
  const [docsShort, setDocsShort] = useState(DocsShort);
  const [leaderBoardShort, setLeaderboardShort] = useState(LeaderBoardShort);
  const [twitterShort, setTwitterShort] = useState(TwitterShort);
  const [discordShort, setDiscordShort] = useState(DiscordShort);
  const [telegramShort, setTelegramShort] = useState(TelegramShort);

  return (
    <div>
      <div
        className={
          showMenu
            ? "transition-element absolute -top-[50px] -left-[18px] z-[60] mt-6 scale-[90%] translate-x-0"
            : "transition-element absolute -top-[50px] -left-[18px] z-[60] mt-6 scale-[90%] -translate-x-[100%]"
        }
      >
        <div className="relative">
          <img
            onMouseEnter={() => setAnakiText(AnakiTextActive)}
            onMouseOut={() => setAnakiText(AnakiText)}
            src={anakiText}
            alt="Anaki Text"
            className="cursor-pointer"
            onClick={() => setShowMenu(false)}
          />
          <h3 className="absolute bottom-[5px] ml-5 left-0 text-[#01FD74] text-3xl">
            ANAKI GAMES
          </h3>
        </div>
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
                style={{ width: "90%", height: "100%", opacity: 0 }}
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
      <div
        className={
          !showMenu
            ? "transition-element absolute -top-[50px] -left-[5px] z-[60] mt-6 scale-[90%] translate-x-0"
            : "transition-element absolute -top-[50px] -left-[5px] z-[60] mt-6 scale-[90%] -translate-x-[100%]"
        }
      >
        <div className="relative">
          <img
            onMouseEnter={() => setAnakiTextShort(AnakiTextShortActive)}
            onMouseOut={() => setAnakiTextShort(AnakiTextShort)}
            src={anakiTextShort}
            alt="Anaki Text"
            className="cursor-pointer"
            onClick={() => setShowMenu(true)}
          />
          <h3 className="absolute bottom-[5px] ml-5 left-0 text-[#01FD74] text-3xl">
            A
          </h3>
        </div>
        {/* Games */}

        <div className="relative mt-2">
          <Tooltip title="Games" arrow placement="right">
            <img
              onMouseEnter={() => setGamesShort(GamesShortActive)}
              onMouseOut={() => setGamesShort(GamesShort)}
              src={gamesShort}
              alt="Anaki Text"
            />
          </Tooltip>
        </div>
        <div className="relative -mt-0.5">
          <Tooltip title="Spin Game" arrow placement="right">
            <img
              onMouseEnter={() => setGameOneShort(GameOneShortActive)}
              onMouseOut={() => setGameOneShort(GameOneShort)}
              src={gameOneShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
        <div className="relative opacity-60">
          <img src={GameTwoShort} alt="Anaki Text" />
        </div>
        <div className="relative opacity-60">
          <img src={GameThreeShort} alt="Anaki Text" />
        </div>

        {/* Wallet */}

        <div
          onMouseEnter={() => setWalletShort(WalletShortActive)}
          onMouseOut={() => setWalletShort(WalletShort)}
          className="relative mt-2 w-max"
        >
          {address ? (
            <ConnectWallet
              detailsBtn={() => {
                return (
                  <Tooltip title="Wallet" arrow placement="right">
                    <img
                      onMouseEnter={() => setWalletShort(WalletShortActive)}
                      onMouseOut={() => setWalletShort(WalletShort)}
                      src={walletShort}
                      alt="Anaki Text"
                      className="cursor-pointer"
                    />
                  </Tooltip>
                );
              }}
            />
          ) : (
            <Tooltip
              title="Wallet"
              arrow
              placement="right"
              onMouseEnter={() => setWalletShort(WalletShortActive)}
              onMouseOut={() => setWalletShort(WalletShort)}
            >
              <div
                onMouseEnter={() => setWalletShort(WalletShortActive)}
                onMouseOut={() => setWalletShort(WalletShort)}
                className="-translate-x-[80px] absolute top-0 left-0 w-1/2 z-[100]"
              >
                <ConnectWallet
                  onMouseEnter={() => setWalletShort(WalletShortActive)}
                  onMouseOut={() => setWalletShort(WalletShort)}
                  btnTitle="t"
                  style={{
                    width: "10%",
                    padding: "17px 0",
                    opacity: 0,
                    fontSize: "10px",
                  }}
                />
              </div>

              <div className="relative top-0 left-0 cursor-pointer z-[3] opacity-1">
                <img
                  onMouseEnter={() => setWalletShort(WalletShortActive)}
                  onMouseOut={() => setWalletShort(WalletShort)}
                  src={walletShort}
                  alt="Anaki Text"
                  className="cursor-pointer"
                />
              </div>
            </Tooltip>
          )}
        </div>

        {/* Chain */}
        <div className="relative mt-2">
          <Tooltip title="Polygon Chain" arrow placement="right">
            <img
              onMouseEnter={() => setChainShort(ChainShortActive)}
              onMouseOut={() => setChainShort(ChainShort)}
              src={chainShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
            <div className="cursor-pointer absolute w-[35px] h-[35px] rounded-full p-1 bg-white top-1 left-3">
              <img src={PolygonLogo} />
            </div>
          </Tooltip>
        </div>
        {/* Nickname */}
        <div onClick={() => openNickname(true)} className="relative mt-2">
          <Tooltip title="Nickname" arrow placement="right">
            <img
              onMouseEnter={() => setNicknameShort(NicknameShortActive)}
              onMouseOut={() => setNicknameShort(NicknameShort)}
              src={nicknameShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
        {/* FAQ */}
        <div onClick={() => setShowFaq(true)} className="relative mt-2">
          <Tooltip title="FAQ" arrow placement="right">
            <img
              onMouseEnter={() => setFaqShort(FAQShortActive)}
              onMouseOut={() => setFaqShort(FAQShort)}
              src={faqShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
        {/* Docs */}
        {/* <div className="relative mt-2">
          <Tooltip title="Docs" arrow placement="right">
            <img
              onMouseEnter={() => setDocsShort(DocsShortActive)}
              onMouseOut={() => setDocsShort(DocsShort)}
              src={docsShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div> */}
        {/* Leaderboard */}
        {/* <div className="relative mt-2">
          <Tooltip title="Leaderboard" arrow placement="right">
            <img
              onMouseEnter={() => setLeaderboardShort(LeaderBoardShortActive)}
              onMouseOut={() => setLeaderboardShort(LeaderBoardShort)}
              src={leaderBoardShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div> */}
        {/* Twitter */}
        <div className="relative mt-2">
          <Tooltip title="Twitter" arrow placement="right">
            <img
              onMouseEnter={() => setTwitterShort(TwitterShortActive)}
              onMouseOut={() => setTwitterShort(TwitterShort)}
              src={twitterShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
        {/* Discord */}
        <div title="Discord" className="relative">
          <Tooltip title="Discord" arrow placement="right">
            <img
              onMouseEnter={() => setDiscordShort(DiscordShortActive)}
              onMouseOut={() => setDiscordShort(DiscordShort)}
              src={discordShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
        {/* Telegram */}
        <div className="relative">
          <Tooltip title="Telegram" arrow placement="right">
            <img
              onMouseEnter={() => setTelegramShort(TelegramShortActive)}
              onMouseOut={() => setTelegramShort(TelegramShort)}
              src={telegramShort}
              alt="Anaki Text"
              className="cursor-pointer"
            />
          </Tooltip>
        </div>
      </div>
    </div>
  );
};

export default Web;
