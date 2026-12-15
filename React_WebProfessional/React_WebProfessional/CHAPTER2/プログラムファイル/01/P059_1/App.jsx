const App = () => {

  const isDeleted = true;

  return (
    <div>
      <h1>JSXの基本</h1>
      {isDeleted ? <del>JavaScript</del> : <p>JavaScript</p>}
    </div>
  );
};

export default App;
