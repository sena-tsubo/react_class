import { Content } from "./components/Content";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ThemeProvider } from "./providers/ThemeProvider";

const App = () => {
  return (
    // ThemeProviderのContextにアクセスしたいコンポーネントを囲む
    <ThemeProvider>
      <Header />
      <Content>メインコンテンツが入ります</Content>
      <Footer />
    </ThemeProvider>
  );
};

export default App;
