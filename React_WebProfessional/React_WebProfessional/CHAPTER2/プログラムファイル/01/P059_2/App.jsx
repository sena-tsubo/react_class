const App = () => {

  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];

  return (
    <ul>
      {fruits.map((fruit) => {
        return <li>{fruit}</li>;
      })}
    </ul>
  );
};

export default App;
