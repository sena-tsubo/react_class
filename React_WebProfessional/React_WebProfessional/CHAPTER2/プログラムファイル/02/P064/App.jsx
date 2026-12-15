const App = () => {

  return (
    <div>

      <header>
        <h1>React入門</h1>
        <nav>
          <ul>
            <li>
              <a href="#jsx">JSX</a>
            </li>
            <li>
              <a href="#component">コンポーネント</a>
            </li>
            <li>
              <a href="#event">イベント</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <h2 id="jsx">JSX</h2>
        <p>JSXについて解説を行います。</p>
        <h2 id="component">コンポーネント</h2>
        <p>コンポーネントについて解説を行います。</p>
        <h2 id="event">イベント</h2>
        <p>イベントについて解説を行います。</p>
      </main>

      <footer>
        <nav>
          <ul>
            <li>
              <a href="#jsx">JSX</a>
            </li>
            <li>
              <a href="#component">コンポーネント</a>
            </li>
            <li>
              <a href="#event">イベント</a>
            </li>
          </ul>
        </nav>
        <small>&copy; 2025</small>
      </footer>

    </div>
  );
};

export default App;
