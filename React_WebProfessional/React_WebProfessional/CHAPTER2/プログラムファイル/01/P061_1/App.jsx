const App = () => {

  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];

  return (
    <ul>
      {fruits.map((fruit, index) => {
        return (
          <li key={index}>{fruit}</li>
        )
      })}
    </ul>
  );
};

export default App;
