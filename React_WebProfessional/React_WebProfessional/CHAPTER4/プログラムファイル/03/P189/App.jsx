import { create } from "zustand";

const useStore = create((set) => ({
  count: 0,
  username: "ユーザー名",
  increment: () =>
    set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));

const Counter = () => {
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const reset = useStore((state) => state.reset);

  console.log("Counter is rendered!");

  return (
    <div>
      <p>現在のカウント: {count}</p>
      <button onClick={increment}>増やす</button>
      <button onClick={reset}>リセット</button>
    </div>
  );
};

const UserInfo = () => {
  const username = useStore((state) => state.username);

  console.log("UserInfo is rendered!");

  return <p>ユーザー名: {username}</p>;
};

const App = () => {
  return (
    <div style={{ display: "grid", gap: "20px" }}>
      <Counter />
      <UserInfo />
    </div>
  );
};

export default App;
