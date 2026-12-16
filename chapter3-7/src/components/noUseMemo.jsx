import { useState } from "react";

const items = [
  { id: 1, category: "果物", name: "りんご" },
  { id: 2, category: "野菜", name: "にんじん" },
  { id: 3, category: "果物", name: "バナナ" },
  { id: 4, category: "野菜", name: "キャベツ" },
  { id: 5, category: "果物", name: "いちご" },
  { id: 6, category: "野菜", name: "ねぎ" },
  { id: 7, category: "果物", name: "みかん" },
  { id: 8, category: "野菜", name: "だいこん" },
  { id: 9, category: "果物", name: "パイナップル" },
  { id: 10, category: "野菜", name: "トマト" },
  { id: 11, category: "果物", name: "ぶどう" },
  { id: 12, category: "野菜", name: "レタス" },
  { id: 13, category: "果物", name: "レモン" },
  { id: 14, category: "野菜", name: "きゅうり" },
  { id: 15, category: "果物", name: "スイカ" },
  { id: 16, category: "野菜", name: "ほうれん草" },
  { id: 17, category: "果物", name: "メロン" },
  { id: 18, category: "野菜", name: "じゃがいも" },
  { id: 19, category: "果物", name: "桃" },
  { id: 20, category: "野菜", name: "なす" },
  { id: 21, category: "果物", name: "さくらんぼ" },
  { id: 22, category: "野菜", name: "ピーマン" },
  { id: 23, category: "果物", name: "柿" },
  { id: 24, category: "野菜", name: "ブロッコリー" },
  { id: 25, category: "果物", name: "梨" },
  { id: 26, category: "野菜", name: "かぼちゃ" },
  { id: 27, category: "果物", name: "キウイ" },
  { id: 28, category: "野菜", name: "玉ねぎ" },
  { id: 29, category: "果物", name: "ブルーベリー" },
  { id: 30, category: "野菜", name: "さつまいも" },
];

const FruitList = ({ items }) => {
  console.log("② FruitList が再描画されました");
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

const NoUseMemoApp = () => {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("果物");

  const filteredItems = items.filter((item) => {
    console.log(`チェック中: ${item.id}番 ${item.name}`);
    return item.category === category;
  });

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={() => setCategory("果物")}>果物</button>
      <button onClick={() => setCategory("野菜")}>野菜</button>
      <FruitList items={filteredItems} />
    </div>
  );
};

export default NoUseMemoApp;