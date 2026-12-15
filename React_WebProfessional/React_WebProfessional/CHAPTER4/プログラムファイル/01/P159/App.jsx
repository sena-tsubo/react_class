import { useState } from "react";

const AccordionItem = ({ title, children }) => {
  // アコーディオンの開閉状態を定義
  const [isOpen, setIsOpen] = useState(false);

  // 開閉状態を切り替える関数
  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button onClick={handleOpenToggle}>{title}</button>
      {isOpen && <div>{children}</div>}
    </div>
  );
};

const Accordion = () => {
  return (
    <div>
      <AccordionItem title="アコーディオン1">
        アコーディオン1のコンテンツ
      </AccordionItem>
      <AccordionItem title="アコーディオン2">
        アコーディオン2のコンテンツ
      </AccordionItem>
    </div>
  );
};

export default Accordion;
