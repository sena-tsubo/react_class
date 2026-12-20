import { useState } from 'react'

// アコーディオン1個分の部品
function AccordionItem({ title, content }) {
  // isOpen：開いているかどうか（最初は閉じている）
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      {/* クリックするたびに true と false が入れ替わる */}
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '▼' : '▶'} {title}
      </button>

      {/* isOpen が true のときだけ本文を表示する */}
      {isOpen && <p>{content}</p>}
    </div>
  )
}

// 部品を3つ並べる
function Accordion() {
  return (
    <>
      <h1>よくある質問</h1>
      <AccordionItem title="Reactとは？" content="画面を作るためのJavaScriptライブラリです。" />
      <AccordionItem title="stateとは？" content="コンポーネントが覚えておく値です。" />
      <AccordionItem title="propsとは？" content="親から子へ渡す値です。" />
    </>
  )
}

export default Accordion
