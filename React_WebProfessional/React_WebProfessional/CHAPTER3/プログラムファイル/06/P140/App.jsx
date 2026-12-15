import { useState, useEffect } from "react";

const WindowSize = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    // リサイズ時にウィンドウの幅を更新するイベントハンドラー
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    // ウィンドウのリサイズイベントを登録
    window.addEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      <p>ウィンドウの幅: {width}px</p>
    </div>
  );
};

export default WindowSize;
