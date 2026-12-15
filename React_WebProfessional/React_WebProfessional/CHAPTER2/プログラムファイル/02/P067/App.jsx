const Header = () => {
  return (
    <header>
      <h1>React入門</h1>
      <Navigation />
    </header>
  );
};

const Footer = () => {
  return (
    <footer>
      <Navigation />
      <small>&copy; 2025</small>
    </footer>
  );
};

const Navigation = () => {
  return (
    <nav>
      <ul>
        <li><a href="#jsx">JSX</a></li>
        <li><a href="#component">コンポーネント</a></li>
        <li><a href="#event">イベント</a></li>
      </ul>
    </nav>
  );
};

const App = () => {
  return (
    <div>
      <Header />

      <main>
        <h2 id="jsx">JSX</h2>
        <p>JSXについて解説を行います。</p>
        <h2 id="component">コンポーネント</h2>
        <p>コンポーネントについて解説を行います。</p>
        <h2 id="event">イベント</h2>
        <p>イベントについて解説を行います。</p>
      </main>

      <Footer />
    </div>
  );
};

export default App;
