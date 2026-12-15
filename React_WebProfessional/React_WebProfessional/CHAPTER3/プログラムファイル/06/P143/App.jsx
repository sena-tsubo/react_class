import { useState, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [double, setDouble] = useState(0);

  // countの変更に応じてdoubleを更新する
  useEffect(() => {
    setDouble(count * 2);
  }, [count]);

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
