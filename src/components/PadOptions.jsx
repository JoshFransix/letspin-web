import React, { useState } from "react";
import GamePad from "./GamePad";
import Columns from "./Columns";
import Options from "./Options";
import Cyclops from "./Sprite";
const PadOptions = () => {
  const [characters, setCharacters] = useState([
    "RedPunk",
    "Cyclops",
    "ToplessCap",
    "RedBlade",
    "LadyPink",
  ]);
  return (
    <div className="absolute top-0 left-[20%] mt-6 w-[800px] md:w-full md:left-3">
      <div className="select-none pointer-events-none w-full scale-[1.3] md:scale-100">
        <GamePad className="relative" />
        <Columns className="absolute top-[30px]" characters={characters} />
      </div>
      <div className="absolute top-20 right-0 w-[300px] z-[5] md:top-[600px] md:left-0 md:text-sm">
        <Options
          characters={characters}
          setCharacters={(value) => setCharacters(value)}
        />
      </div>
    </div>
  );
};

export default PadOptions;
