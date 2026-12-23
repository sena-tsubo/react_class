// ==================================================
// 【カート】入っている商品一覧・合計金額・削除/空にする操作を行うコンポーネント
// ==================================================
import { useCartStore } from "../store/useCartStore";

const Cart = () => {
  // ストアから必要なデータと関数を取り出す
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  // 合計金額を計算する（価格 × 個数 をすべて足す）
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "left",
      }}
    >
      <h2>ショッピングカート</h2>

      {items.length === 0 ? (
        <p>カートは空です。</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <span>
                  {item.name}（¥{item.price.toLocaleString()} × {item.quantity}）
                </span>
                <button onClick={() => removeItem(item.id)}>削除</button>
              </li>
            ))}
          </ul>

          <p style={{ fontSize: "18px", fontWeight: "bold" }}>
            合計金額：¥{totalPrice.toLocaleString()}
          </p>

          <button onClick={clearCart}>カートを空にする</button>
        </>
      )}
    </section>
  );
};

export default Cart;
