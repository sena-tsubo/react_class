const App = () => {

  const attributes = {
    id: "bar",
    className: "foo",
  };

  return (
    <div>
      <h1 {...attributes}>JSXの基本</h1>
    </div>
  );
};

export default App;
