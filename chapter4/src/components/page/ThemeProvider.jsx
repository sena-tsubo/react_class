import { createContext , useState } from "react";

export const ThemeContext = createContext({});

export const ThemeProvider = ({children}) => {
    const [theme , setTheme] = useState("light");
    const handleThemeToggle = () => {
        setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
    }

      // valueにはグローバルに共有したい状態と関数を設定
      // 子コンポーネントでグローバルステートを利用するためにProviderでchildrenを囲む
      return (
        <ThemeContext.Provider value={{ theme, onThemeToggle: handleThemeToggle }}>
          {children}
        </ThemeContext.Provider>
      );
}