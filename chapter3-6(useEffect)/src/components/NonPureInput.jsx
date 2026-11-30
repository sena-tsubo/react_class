import { useState } from "react";

const NonPureInput = () => {
  const [, setRenderCount] = useState(0);

  const inputElement = document.getElementById("my-input");

  const handleRender = () => {
    // ステートを更新し再レンダリングを引き起こす
    setRenderCount((prev) => prev + 1);
  };

  // コンポーネントのトップレベルに副作用をともなう処理がある
  if (inputElement) {
    inputElement.focus();
  }

  return (
    <div>
      <input id="my-input" />
      <button onClick={handleRender}>再レンダリング</button>
    </div>
  );
};

export default NonPureInput;


