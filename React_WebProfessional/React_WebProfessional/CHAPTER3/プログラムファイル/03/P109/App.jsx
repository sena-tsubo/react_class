import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    // 加算
    case "increment":
      return state + 1;
    // 減算
    case "decrement":
      return state - 1;
    // 乗算
    case "multiply":
      return state * 2;
    default:
      return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <p>カウント: {state}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+1</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-1</button>
      <button onClick={() => dispatch({ type: "multiply" })}>×2</button>
    </div>
  );
};

export default Counter;
