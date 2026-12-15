import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1); // setCount(10 + 1)
    setCount((prev) => prev + 1); // setCount(11 + 1)
  };

  return (
    <button onClick={handleClick}>
      {count}回押しました
    </button>
  );
};

export default Counter;
