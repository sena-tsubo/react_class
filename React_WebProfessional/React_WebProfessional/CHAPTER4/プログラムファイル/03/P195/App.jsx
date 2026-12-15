import { atom, useAtom, useAtomValue } from "jotai";

const countAtom = atom(0);
const doubledCountAtom = atom((get) => get(countAtom) * 2);

const Counter = () => {
  const [count, setCount] = useAtom(countAtom);
  // useAtomValueを使ってRead only atomを読み込む
  const doubledCount = useAtomValue(doubledCountAtom);

  const increment = () => setCount((prev) => prev + 1);
  const reset = () => setCount(0);

  return (
    <div>
      <p>現在のカウント: {count}</p>
      <p>二倍のカウント: {doubledCount}</p>
      <button onClick={increment}>増やす</button>
      <button onClick={reset}>リセット</button>
    </div>
  );
};

export default Counter;
