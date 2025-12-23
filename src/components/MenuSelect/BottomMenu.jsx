import React from "react";
import LeftArrow from "../../assets/Web/3. Menu Game Selection/3.2. PC & Pad Menu Game Selection/3.2.2. Game Windows (same mobile version)/3.2.2.4. Left & Right Button(same mobile version)/3.2.2.4_Left_Right_button_select.png";
import Question from "../../assets/Web/3. Menu Game Selection/3.2. PC & Pad Menu Game Selection/3.2.2. Game Windows (same mobile version)/3.2.2.3. Rules Button(same mobile version)/3.2.2.3_Rules_button_select.png";

const BottomMenu = ({ scrollLeft, scrollRight, showRules }) => {
  return (
    <div className=" w-full flex ">
      <img
        onClick={scrollLeft}
        src={LeftArrow}
        alt="Left arrow"
        className="cursor-pointer"
      />
      <img
        onClick={showRules}
        src={Question}
        alt="Left arrow"
        className="mx-6 cursor-pointer"
      />
      <img
        onClick={scrollRight}
        src={LeftArrow}
        alt="Left arrow"
        className="cursor-pointer scale-x-[-1]"
      />
    </div>
  );
};

export default BottomMenu;
