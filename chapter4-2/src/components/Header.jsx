// ==================================================
// 【ヘッダー】カートの合計個数だけを表示するコンポーネント
// ==================================================
import { useCartStore } from "../store/useCartStore";

const Header = () => {
  // ストアからカートの中身（items）だけを取り出す
  const items = useCartStore((state) => state.items);

  // カートに入っている全商品の合計個数を計算する
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 24px",
        backgroundColor: "#222",
        color: "#fff",
        borderRadius: "8px",
        marginBottom: "24px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "20px" }}>ミニECショップ</h1>
      <div>
        🛒 カート：<strong>{totalCount}点</strong>
      </div>
    </header>
  );
};

export default Header;
