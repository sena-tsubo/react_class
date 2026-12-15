"use client";
import { useState } from "react";
import { incrementCount } from "./actions";

const ServerFunctions = () => {
  const [count, setCount] = useState(0);

  const handleClick = async () => {
    const newCount = await incrementCount();
    setCount(newCount);
  };

  return (
    <div>
      <button type="button" onClick={handleClick}>
        click!!
      </button>
      <p>Count: {count}</p>
    </div>
  );
};
export default ServerFunctions;
