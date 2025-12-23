import React, { useState } from "react";

const Options = ({ characters, setCharacters }) => {
  const [age, setAge] = useState("");

  const handleChange = (value, index) => {
    let newArr = [...characters];
    newArr[index] = value;
    setCharacters(newArr);
  };

  return (
    <div className="flex flex-col">
      {characters.map((item, i) => (
        <div key={i} className="mb-6">
          <h5>Column {i + 1}</h5>
          <select
            value={item}
            onChange={(e) => handleChange(e.target.value, i)}
            className="form-select form-select-sm mt-2"
          >
            <option value="Cyclops">Cyclops</option>
            <option value="RedPunk">Redpunk</option>
            <option value="RedBlade">Redblade</option>
            <option value="LadyPink">Ladypink</option>
            <option value="ToplessCap">Topless Cap</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default Options;
