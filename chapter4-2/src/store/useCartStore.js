// ==================================================
// 【ストア】アプリ全体で共有する「ショッピングカート」の箱
// ==================================================
import { create } from "zustand";

// 他のファイルから import して使えるように export をつける
export const useCartStore = create((set) => ({
  // カートに入っている商品の一覧（最初は空の配列）
  // 1件のデータ例: { id: 1, name: "りんご", price: 150, quantity: 2 }
  items: [],

  // 商品をカートに追加する関数
  addItem: (product) =>
    set((state) => {
      // すでに同じ商品がカートに入っているか探す
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        // すでにある場合：その商品の quantity（個数）だけ +1 する
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      // まだない場合：新しく個数 1 でカートに追加する
      return {
        items: [...state.items, { ...product, quantity: 1 }],
      };
    }),

  // 指定した ID の商品をカートから削除する関数
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  // カートをすべて空にする関数（Counter の reset と同じ！）
  clearCart: () => set({ items: [] }),
}));
