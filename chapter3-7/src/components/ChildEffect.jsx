import { useCallback, useState, useEffect } from "react";

const Component = () => {
  const [count, setCount] = useState(0);

  // 変更前: 再レンダリングのたびに新しい関数が作られる
  // const handleClick = () => {
  //   console.log("ボタンがクリックされました");
  // };

  // 変更後: useCallbackで関数をメモ化し、再レンダリング後も同じ関数を使う
  const handleClick = useCallback(() => {
    console.log("ボタンがクリックされました");
  }, []);

  useEffect(() => {
    console.log("useEffect 発火");
    // handleClickの参照が変わったときだけ実行する
  }, [handleClick]);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        カウントを増やす: {count}
      </button>
      <button onClick={handleClick}>ログを出す</button>
    </>
  );
};

export default Component;