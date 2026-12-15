import React, { useState, useEffect, useCallback } from "react";

const Component = () => {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("ボタンがクリックされました");
  }, []);

  useEffect(() => {
    console.log("useEffect 発火");
  }, [handleClick]); // 関数の参照が変わらないため、useEffectは不要に実行されない

  return (
    <button onClick={() => setCount(count + 1)}>カウントを増やす</button>
  );
};

export default Component;