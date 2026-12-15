import React, { useState, useCallback } from "react";

const Child = React.memo(({ onClick }) => {
  console.log("Childが再レンダリングされました");
  return <button onClick={onClick}>子コンポーネントのボタン</button>;
});

const Parent = () => {
  const [count, setCount] = useState(0);

  // useCallback を使って関数をメモ化
  const handleClick = useCallback(() => {
    console.log("ボタンがクリックされました");
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>カウントを増やす</button>
      <Child onClick={handleClick} />
    </div>
  );
};

export default Parent;