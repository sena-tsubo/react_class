const App = () => {

  const hasLead = true;

  return (
    <div>
      <h1>JSXの基本</h1>
      {hasLead && <p>JavaScript</p>}
    </div>
  );
};

export default App;
