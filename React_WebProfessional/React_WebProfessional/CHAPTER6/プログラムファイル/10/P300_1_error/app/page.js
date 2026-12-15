import { useState } from "react";

const Home = () => {
  const [count] = useState(0);
  console.log(count);
  return <div>TOPページ</div>;
};

export default Home;
