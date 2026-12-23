// ==================================================
// 【メイン画面】3つのコンポーネントを並べるだけ！
// ※ Props の受け渡し（バケツリレー）が一切ないのが Zustand の強み
// ==================================================
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "24px" }}>
      <Header />
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
