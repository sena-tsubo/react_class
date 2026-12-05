import { useEffect, useRef } from "react";

const PureInput = () => {
  // useRefでテキストフィールドへの参照を取得
  const inputRef = useRef(null);

  useEffect(() => {
    // コンポーネントが初回レンダリングされた後に副作用としてフォーカスを設定
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return <input ref={inputRef} />;
};

export default PureInput;
