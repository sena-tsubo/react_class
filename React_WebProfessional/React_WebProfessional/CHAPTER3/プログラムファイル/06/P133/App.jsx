const PureCounter = ({ count }) => {
  // 受け取ったcountをそのまま表示するだけ
  return <p>カウント: {count}</p>;
};

const Counters = () => {
  return (
    <div>
      {/* 必要な値を明示的に props として渡す */}
      <PureCounter count={1} />
      <PureCounter count={2} />
      <PureCounter count={3} />
    </div>
  );
};

export default Counters;
