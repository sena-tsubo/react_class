import "./App.css";
import Parent from "./components/ChildBad";
import ParentFn from "./components/ChildFnGood"
import ChildEffect from './components/ChildEffect'
import UseMemoApp from "./components/useMemo";
function App() {
  return ( 
  <>
    <ChildEffect />
    <UseMemoApp />
  </>);
}

export default App;
