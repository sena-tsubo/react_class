const App = () => {

  const myFavoriteFruit = "みかん";
  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{
          fruit === myFavoriteFruit
          ? <strong>{fruit}</strong>
          : fruit
        }</li>
      ))}
    </ul>
  );
};

export default App;
