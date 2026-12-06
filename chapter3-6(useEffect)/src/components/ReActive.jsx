import { useEffect, useState } from "react";

const ReActive = ({ value: count, onIncrement }) => {
  const [otherValue, setOtherValue] = useState(0);

  useEffect(() => {
    console.log("[依存配列なし] renderのたびに実行");
  });

  useEffect(() => {
    console.log("[空の依存配列] マウント後に実行");
  }, []);

  useEffect(() => {
    console.log("[countに依存] 初回とcountが変わった後に実行:", count);
  }, [count]);

  return (
    <div>
      <h2>useEffectとリアクティブな値</h2>
      <p>
        count（親から届くprops）: {count}{" "}
        <button onClick={onIncrement}>countを+1</button>
      </p>
      <p>
        別のstate: {otherValue}{" "}
        <button onClick={() => setOtherValue((value) => value + 1)}>
          別のstateを+1
        </button>
      </p>
    </div>
  );
};

export default ReActive;
