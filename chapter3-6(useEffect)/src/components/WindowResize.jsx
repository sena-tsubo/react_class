import { useEffect, useState } from "react";

const WindowResize = () => {
  // ウィンドウの幅を保持するための状態を定義。なぜかはスライド
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      <p>ウィンドウの幅: {windowWidth}px</p>
    </div>
  );
};

export default WindowResize;