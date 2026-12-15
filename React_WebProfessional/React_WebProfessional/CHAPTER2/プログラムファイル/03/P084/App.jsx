const Button = ({ onClick, children }) => {

  return (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  );
};

const App = () => {

  const handleClick = () => {
    alert("button要素がクリックされました");
  };

  return (
    <>
      <Button onClick={handleClick}>ボタン</Button>
    </>
  );
};

export default App;
