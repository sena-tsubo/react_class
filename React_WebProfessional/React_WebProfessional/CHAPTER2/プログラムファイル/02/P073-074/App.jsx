import Header from "./components/Header";
import Footer from "./components/Footer";
import Content from "./components/Content";

const App = () => {
  return (
    <div>
      <Header />

      <main>
        <Content
          id="jsx"
          title="JSX"
          description="JSXについて解説を行います。"
        />
        <Content
          id="component"
          title="コンポーネント"
          description="コンポーネントについて解説を行います。"
        />
        <Content
          id="event"
          title="イベント"
          description="イベントについて解説を行います。"
        />
      </main>

      <Footer />
    </div>
  );
};

export default App;
