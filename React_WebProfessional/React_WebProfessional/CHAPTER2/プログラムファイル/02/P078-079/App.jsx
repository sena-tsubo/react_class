import Layout from "./components/Layout";
import Content from "./components/Content";

const App = () => {
  const contents = [
    {
      id: "jsx",
      title: "JSX",
      description: "JSXについて解説を行います。",
    },
    {
      id: "component",
      title: "コンポーネント",
      description: "コンポーネントについて解説を行います。",
    },
    {
      id: "event",
      title: "イベント",
      description: "イベントについて解説を行います。",
    },
  ];

  return (
    <Layout>
      {contents.map((content) => (
        <Content key={content.id} {...content} />
      ))}
    </Layout>
  );
};

export default App;
