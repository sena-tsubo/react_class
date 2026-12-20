//P159のプログラムのコードになります。
import {useState} from "react";
import "./Accordion.css";
const AccordionItem = ({title , children}) => {
    //アコーディアオンの開閉状態を定義
    const [isOpen , setIsOpen] = useState(false);
    const handleOpenToggle = () => {
        console.log('開閉を検知しました')
        setIsOpen(!isOpen);
    }

    return (
        <div>
            <button onClick={handleOpenToggle} aria-expanded={isOpen}>{title}</button>
            {isOpen && <div>{children}</div>}
        </div>
    )
}

const Accordion = () => {
    return (
        <div className="accordion">
            <AccordionItem title="アコーディオン1">
                アコーディオン１のコンテンツ
            </AccordionItem>
            <AccordionItem title="アコーディオン1">
                アコーディオン2のコンテンツ
            </AccordionItem>
            {/**実装例を下記に書きます。 */}
            <h1>よくある質問</h1>
            <AccordionItem title="Reactとは？">
                画面を作るためのJavaScriptライブラリです。
            </AccordionItem>
            <AccordionItem title="stateとは？">
                コンポーネントが覚えておく値です。
            </AccordionItem>
            <AccordionItem title="propsとは？">
                親から子へ渡す値です。
            </AccordionItem>
        </div>
    )
}
export default Accordion;