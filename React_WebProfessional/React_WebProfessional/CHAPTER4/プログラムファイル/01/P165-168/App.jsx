import { useState } from "react";
import { Content } from "./components/Content";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

const App = () => {
  // アプリケーション全体で利用するテーマの状態を定義
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <Content theme={theme}>メインコンテンツが入ります</Content>
      <Footer theme={theme} />
    </div>
  );
};

export default App;
