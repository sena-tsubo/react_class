// ==================================================
// 【手順1】状態（データ）と操作をまとめた「ストア（共有の箱）」を作る
// ==================================================
// 1-1. Zustand から、ストアを作るための関数「create」を読み込む
import { create } from "zustand";

// 1-2. create() で「数字」と「それを書き換える関数」をセットにした useStore を作る
//      ※ set は「データを書き換えるための専用ペン」
const useStore = create((set) => ({
  // 管理するデータ（初期値は 0）
  count: 0,
  // 増やす機能：今の状態（state）を見て、count を +1 した値に書き換える
  increment: () => set((state) => ({ count: state.count + 1 })),
  // リセット機能：今の値に関係なく、count を 0 に書き換える
  reset: () => set({ count: 0 }),
}));

// ==================================================
// 【手順2】コンポーネントの中で、ストアから必要なものだけ取り出す
// ==================================================
const Counter = () => {
  // useStore((state) => ...) で、必要なデータ・関数をピンポイントで取り出す
  // ※ 必要なものだけ指定することで、無駄な再描画を防げる
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const reset = useStore((state) => state.reset);

  // ==================================================
  // 【手順3】画面（JSX）に表示して、ボタンと関数を結びつける
  // ==================================================
  return (
    <div>
      {/* {count} で現在の数字を画面に表示する（値が変わると自動で更新される） */}
      <p>現在のカウント: {count}</p>
      {/* ボタンが押されたときに実行する関数を onClick に渡す（※ () はつけない） */}
      <button onClick={increment}>増やす</button>
      <button onClick={reset}>リセット</button>
    </div>
  );
};

// 他のファイル（App.jsx など）からこの Counter を使えるように公開する
export default Counter;
