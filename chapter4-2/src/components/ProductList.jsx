// ==================================================
// 【商品一覧】商品を表示して「カートに入れる」ボタンを提供するコンポーネント
// ==================================================
import { useCartStore } from "../store/useCartStore";

// お店に並んでいる商品データ（固定のサンプル）
const PRODUCTS = [
  { id: 1, name: "こだわりコーヒー豆", price: 1200 },
  { id: 2, name: "ステンレスマグカップ", price: 2400 },
  { id: 3, name: "手焼きクッキー詰め合わせ", price: 850 },
];

const ProductList = () => {
  // ストアから「カートに追加する関数（addItem）」だけを取り出す
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section style={{ marginBottom: "24px" }}>
      <h2>商品一覧</h2>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "16px",
              width: "200px",
              textAlign: "left",
            }}
          >
            <h3 style={{ margin: "0 0 8px", fontSize: "16px" }}>
              {product.name}
            </h3>
            <p style={{ margin: "0 0 12px", fontWeight: "bold" }}>
              ¥{product.price.toLocaleString()}
            </p>
            {/* ボタンが押されたら、この商品（product）を addItem に渡す */}
            <button onClick={() => addItem(product)}>カートに入れる</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
