import { useState } from "react";
import "./Accordion.css";

// P160：親から状態(isOpen)と関数(onToggle)を受け取る子
const SingleAccordionItem = ({ title, children, isOpen, onToggle }) => {
  return (
    <div>
      <button onClick={onToggle} aria-expanded={isOpen}>
        {title}
      </button>
      {isOpen && <div>{children}</div>}
    </div>
  );
};

// P161：開いている番号を親で一元管理する
const SingleOpenAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="accordion">
      <h1>よくある質問（1つだけ開く版）</h1>
      <SingleAccordionItem
        title="Reactとは？"
        isOpen={openIndex === 1}
        onToggle={() => handleToggle(1)}
      >
        画面を作るためのJavaScriptライブラリです。
      </SingleAccordionItem>
      <SingleAccordionItem
        title="stateとは？"
        isOpen={openIndex === 2}
        onToggle={() => handleToggle(2)}
      >
        コンポーネントが覚えておく値です。
      </SingleAccordionItem>
    </div>
  );
};

export default SingleOpenAccordion;