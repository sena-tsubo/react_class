import { memo, useState } from "react";

const Child = memo(function Child({ count }) {
  console.log("Childが再描画されました");
  return <p>カウント: {count}</p>;
});

export default function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  return (
    <main>
      <button type="button" onClick={() => setCount(count + 1)}>
        カウントを増やす
      </button>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="入力してみてください"
      />
      <Child count={count} />
    </main>
  );
}
