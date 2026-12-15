import { useRef, useState } from "react";

const Timer = () => {
  const timerRef = useRef(null);
  const [seconds, setSeconds] = useState(0);

  const handleStart = () => {
    if (timerRef.current === null) {
      // タイマーIDをrefに保存
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };
  const handleStop = () => {
    if (timerRef.current !== null) {
      // refに保存されたタイマーIDを使ってタイマーを停止
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <div>
      <p>経過秒数: {seconds}</p>
      <button onClick={handleStart}>タイマー開始</button>
      <button onClick={handleStop}>タイマー停止</button>
    </div>
  );
};

export default Timer;
