import React from "react";
import Dialog from "@mui/material/Dialog";
import Modal from "../assets/Web/5. Pop Ups/5.2. PC & Pad version  Pop Ups/5.2.1. FAQ  Pop Up PC/5.2.1_FAQBaseWindow_PC.png";

const SpinGameRules = ({ open, close }) => {
  return (
    <Dialog open={open}>
      <div className="relative overflow-hidden">
        <img
          src={Modal}
          alt="SetNickname Modal"
          className="pointer-events-none"
        />
        <div className="absolute top-3 left-0 text-primary w-full h-[97%] flex items-center flex-col justify-between sm:top-1.5">
          <h1 className="w-full text-center text-xl sm:text-base">
            Spin Game Rules
          </h1>

          <div className="w-11/12 -mt-[10%] leading-[2rem] text-justify h-[400px] overflow-y-auto pr-3 sm:h-[300px] sm:text-sm sm:pt-4">
            <div className="mb-8">
              <p className="mt-4 text-sm">
                Enter a room, place your bet, and compete. When the room fills,
                the spin decides the winner, who claims the entire pot.
              </p>
            </div>
            <div className="mb-8">
              <h1 className="underline">How to Play:</h1>
              <ul className="mt-4 text-sm">
                <li>• Pick a Room: Choose from 2, 3, 5, or 10 players.</li>
                <li className="mt-1">
                  • Reward: Bigger the room - higher reward.
                </li>
                <li className="mt-1">• Bet: Decide your MATIC stake.</li>
                <li className="mt-1">
                  • Get an Avatar: A Pixel Avatar is assigned to your wallet.
                </li>
                <li className="mt-1">
                  • Spin & Win: The wheel picks the winner.
                </li>
                <li className="mt-1">• Claim: Winner secures all bets.</li>
              </ul>
            </div>
            <div className="mb-8">
              <p className="mt-4 text-sm">
                Fast, fun, and fair—a quick spin to victory.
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

export default SpinGameRules;
