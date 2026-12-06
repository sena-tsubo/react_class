import { useState } from "react";
import PureInput from "./components/PureInput";
import ReActive from "./components/ReActive";
import WindowResize from "./components/WindowResize";

function App() {
  const [parentValue, setParentValue] = useState(0);

  return (
    <>
      <ReActive
        value={parentValue}
        onIncrement={() => setParentValue((value) => value + 1)}
      />
      <PureInput />
      <WindowResize />
    </>
  )
}

export default App
