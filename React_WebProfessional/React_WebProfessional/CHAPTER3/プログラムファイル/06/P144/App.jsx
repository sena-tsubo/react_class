import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const double = count * 2; // レンダリング中に直接計算する

  return (
    <div>
      <p>Count: {count}</p>
      <p>Double: {double}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>
        カウントを増やす
      </button>
    </div>
  );
};

export default Counter;
