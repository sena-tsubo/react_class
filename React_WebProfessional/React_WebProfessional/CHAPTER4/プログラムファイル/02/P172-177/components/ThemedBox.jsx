import { useContext } from "react";
import { ThemeContext } from "../providers/ThemeProvider.jsx";

export const ThemedBox = () => {
  // contextからthemeを取得
  const { theme } = useContext(ThemeContext);

  const backgroundColor = theme === "light" ? "#00a2d6" : "#1c68b2";

  return (
    <div
      style={{
        backgroundColor,
        display: "grid",
        placeItems: "center",
        padding: "20px",
      }}
    >
      <p style={{ color: "#fff" }}>テーマで色が変わるボックス</p>
    </div>
  );
};
