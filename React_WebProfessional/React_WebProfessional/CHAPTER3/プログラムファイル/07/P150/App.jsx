import React, { useState, useEffect } from "react";

const Component = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("ボタンがクリックされました");
  };

  useEffect(() => {
    console.log("useEffect 発火");
  }, [handleClick]);

  return (
    <button onClick={() => setCount(count + 1)}>カウントを増やす</button>
  );
};

export default Component;