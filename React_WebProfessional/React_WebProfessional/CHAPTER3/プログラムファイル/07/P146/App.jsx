import React from "react";

const Child = React.memo(({ count }) => {
  console.log("Childが再レンダリングされました");
  return <p>カウント: {count}</p>;
});

const Parent = () => {
  const [count, setCount] = React.useState(0);
  const [text, setText] = React.useState("");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>カウントを増やす</button>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Child count={count} />
    </div>
  );
};

export default Parent;