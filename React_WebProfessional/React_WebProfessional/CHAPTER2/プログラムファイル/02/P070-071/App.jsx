import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>

      <Header />

      <main>
        <h2 id="jsx">JSX</h2>
        <p>JSXについて解説を行います。</p>
        <h2 id="component">コンポーネント</h2>
        <p>コンポーネントについて解説を行います。</p>
        <h2 id="event">イベント</h2>
        <p>イベントについて解説を行います。</p>
      </main>

      <Footer />

    </div>
  );
};

export default App;
