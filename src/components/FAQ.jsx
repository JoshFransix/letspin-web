import React from "react";
import Dialog from "@mui/material/Dialog";
import Modal from "../assets/Web/5. Pop Ups/5.2. PC & Pad version  Pop Ups/5.2.1. FAQ  Pop Up PC/5.2.1_FAQBaseWindow_PC.png";

const FAQ = ({ open, close }) => {
  return (
    <Dialog open={open}>
      <div className="relative overflow-hidden w-full h-full">
        <img
          src={Modal}
          alt="SetNickname Modal"
          className="pointer-events-none"
        />
        <div className="absolute top-3 left-0 text-primary w-full h-[97%] flex items-center flex-col justify-between sm:top-1.5">
          <h1 className="w-full text-center text-xl sm:text-base">fAQ</h1>

          <div className="w-11/12 -mt-[10%] leading-[2rem] text-justify h-[400px] overflow-y-auto pr-3 sm:h-[300px] sm:text-sm sm:pt-4">
            <div className="mb-8">
              <h1 className="underline">What is Anaki?</h1>
              <p className="mt-4 text-sm">
                Anaki is a player-vs-player GambleFi platform. Players play
                games & place bets in MATIC against each other. The more players
                in the session, the lower the odds, but higher the prize. Winner
                takes all, after a 10% fee.
              </p>
            </div>
            <div className="mb-8">
              <h1 className="underline">Can I trust the Anaki platform?</h1>
              <p className="mt-4 text-sm">
                Yes. Anaki's games are on the Polygon blockchain, with every
                contract visible to the public for complete transparency and
                trust.
              </p>
            </div>
            <div className="mb-8">
              <h1 className="underline">How is game fairness ensured?</h1>
              <p className="mt-4 text-sm">
                Each game's outcome is determined by a tamper-proof Oracle
                network, ensuring every win is fair and every game is square.
              </p>
            </div>
          </div>

          <button
            onClick={close}
            className="hover-bg-primary -mt-[20px] w-[97.5%] text-center py-[14px] rounded-lg text-primary bg-[rgba(1,253,116,0.1)] transition-element border border-primary sm:py-[6px] sm:-mt-[36px]"
          >
            ok
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default FAQ;
