import { useEffect, useState } from "react";

const ReActive = ({ value, onIncrement }) => {
  const [otherValue, setOtherValue] = useState(0);

  useEffect(() => {
    console.log("[依存配列なし] renderのたびに実行");
  });

  useEffect(() => {
    console.log("[空の依存配列] マウント後に実行");
  }, []);

  useEffect(() => {
    console.log("[valueに依存] 初回とvalueが変わった後に実行:", value);
  }, [value]);

  return (
    <div>
      <h2>useEffectとリアクティブな値</h2>
      <p>
        親から届くvalue: {value}{" "}
        <button onClick={onIncrement}>countを+1</button>
      </p>
      <p>
        別のstate: {otherValue}{" "}
        <button onClick={() => setOtherValue((previousValue) => previousValue + 1)}>
          別のstateを+1
        </button>
      </p>
    </div>
  );
};

export default ReActive;
