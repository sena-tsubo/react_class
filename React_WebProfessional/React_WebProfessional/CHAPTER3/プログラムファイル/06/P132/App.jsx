let count = 0;

const NonPureCounter = () => {
  // レンダリング時にcountを直接変更している
  count += 1;
  return <p>カウント: {count}</p>;
};

const Counters = () => {
  return (
    <div>
      <NonPureCounter />
      <NonPureCounter />
      <NonPureCounter />
    </div>
  );
};

export default Counters;
