import React, { useState, useEffect } from "react";
import TopMenu from "../../assets/Web/4. Up Menu/4.1. Up Menu Metamorphose Animation/4.1.1. Up Menu Metamorphose Animation Sound ON/4.1.1_UpMenu_Metamorphose_Animation_SoundON_frame009.png";
// Rules
import Rules from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.3. UM Rules Button/4.2.3.1_UM_Rules_button_static.png";
import RulesSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.3. UM Rules Button/4.2.3.1_UM_Rules_button_select_push.png";
// Smart Contract
import Smart from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.4. UM Smart Contract Button/4.2.4.1_UM_SmartContract_button_static.png";
import SmartSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.4. UM Smart Contract Button/4.2.4.1_UM_SmartContract_button_select_push.png";
// Statistic
import Statistic from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.5. UM Statistic Button/4.2.5.1_UM_Statistic_button_static.png";
import StatisticSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.5. UM Statistic Button/4.2.5.1_UM_Statistic_button_select_push.png";
// Sound
import SoundOn from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.6. UM Sound Button/4.2.6.1_UM_Sound-ON_button_static.png";
import SoundOnSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.6. UM Sound Button/4.2.6.1_UM_Sound-ON_button_select_push.png";
import SoundOff from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.6. UM Sound Button/4.2.6.1_UM_Sound-OFF_button_static.png";
import SoundOffSelect from "../../assets/Web/4. Up Menu/4.2. Up Menu Buttons/4.2.6. UM Sound Button/4.2.6.1_UM_Sound-OFF_button_select_push.png";
import getNickname from "../../util/nickname";

const UpMenu = ({ showRules }) => {
  const [transitionEnd, setTransitionEnd] = useState(true);
  const [rules, setRules] = useState(Rules);
  const [smart, setSmart] = useState(Smart);
  const [statistic, setStatistic] = useState(Statistic);
  const [myNickname, setMyNickname] = useState(
    localStorage.getItem("nickname")
  );

  const [sound, setSound] = useState(SoundOn);
  const [music, setMusic] = useState(true);

  const checkMusic = () => {
    setMusic(!music);
    soundEnter();
  };

  const soundEnter = () => {
    if (music) {
      setSound(SoundOnSelect);
    } else {
      setSound(SoundOffSelect);
    }
  };
  const soundLeave = () => {
    if (music) {
      setSound(SoundOn);
    } else {
      setSound(SoundOff);
    }
  };

  return (
    <div className="absolute top-0 left-0 z-[30]">
      {!transitionEnd && (
        <div className="flex justify-center">
          <img src={TopMenu} alt="Set Nickname" />
        </div>
      )}
      {transitionEnd && (
        <div className="relative mt-[2.5px] w-full top-[0px] left-[16px]">
          <h1 className="mb-[7px] opacity-85 -ml-2 text-center rounded-md border border-primary bg-secondary text-primary text-xs w-[319px] py-0.5">
            {myNickname || "Set Nickname"}
          </h1>
          <div className="flex relative justify-around w-[92%]">
            <img
              onClick={showRules}
              className="cursor-pointer"
              src={rules}
              alt="Rules"
              onMouseEnter={() => setRules(RulesSelect)}
              onMouseOut={() => setRules(Rules)}
            />
            <img
              className="ml-3 cursor-pointer"
              src={smart}
              alt="Smart Contract"
              onMouseEnter={() => setSmart(SmartSelect)}
              onMouseOut={() => setSmart(Smart)}
            />
            <img
              className="cursor-pointer"
              src={statistic}
              alt="Statistics"
              onMouseEnter={() => setStatistic(StatisticSelect)}
              onMouseOut={() => setStatistic(Statistic)}
            />
            <img
              className="cursor-pointer"
              onClick={checkMusic}
              src={sound}
              alt="Rules"
              onMouseEnter={soundEnter}
              onMouseOut={soundLeave}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UpMenu;
