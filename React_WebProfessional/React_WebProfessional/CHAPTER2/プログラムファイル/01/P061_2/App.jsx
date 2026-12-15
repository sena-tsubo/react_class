const App = () => {

  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
};

export default App;
