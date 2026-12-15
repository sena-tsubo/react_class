const App = () => {

  const handleClick = () => {
    alert("クリックされました");
  };

  return (
    <button type="button" onClick={handleClick}>
      クリック
    </button>
  );
};

export default App;
