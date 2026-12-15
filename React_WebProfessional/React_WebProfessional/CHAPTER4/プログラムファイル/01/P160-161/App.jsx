import { useState } from "react";

// 開閉状態とそれを切り替える関数はpropsとして受け取る
const AccordionItem = ({ title, children, isOpen, onToggle }) => {
  return (
    <div>
      <button onClick={onToggle}>{title}</button>
      {isOpen && <div>{children}</div>}
    </div>
  );
};

const Accordion = () => {
  // 現在開いているアコーディオンのインデックスを定義
  const [openIndex, setOpenIndex] = useState(null);

  // 開閉状態を切り替える関数
  const handleToggle = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div>
      <AccordionItem
        title="セクション1"
        isOpen={openIndex === 1}
        onToggle={() => handleToggle(1)}
      >
        セクション1のコンテンツ
      </AccordionItem>
      <AccordionItem
        title="セクション2"
        isOpen={openIndex === 2}
        onToggle={() => handleToggle(2)}
      >
        セクション2のコンテンツ
      </AccordionItem>
    </div>
  );
};

export default Accordion;
