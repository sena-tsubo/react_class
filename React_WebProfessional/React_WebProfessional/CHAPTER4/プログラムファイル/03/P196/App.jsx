import { atom, useAtomValue, useSetAtom } from "jotai";

const countAtom = atom(0);
// countAtomを操作するWrite only atom
const incrementAtom = atom(null, (_get, set) => {
  set(countAtom, (prev) => prev + 1);
});
const resetAtom = atom(null, (_get, set) => {
  set(countAtom, 0);
});

const Counter = () => {
  const count = useAtomValue(countAtom);
  // useSetAtomを使ってWrite only atomを読み込む
  const increment = useSetAtom(incrementAtom);
  const reset = useSetAtom(resetAtom);

  return (
    <div>
      <p>現在のカウント: {count}</p>
      <button onClick={increment}>増やす</button>
      <button onClick={reset}>リセット</button>
    </div>
  );
};

export default Counter;
