import {useEffect,useState } from 'react';

const WindowResize = () => {
    // ウィンドウの幅を保持するための状態を定義。なぜかはスライド
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        // ウィンドウのリサイズイベントに対するハンドラを定義
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        /**
         * useEffectの中で副作用としてイベントリスナーを登録する
         * これにより、コンポーネントがマウントされたときにリスナーが登録される
         */
        window.addEventListener('resize', handleResize);

    });
    return (
    
    <div>
        {/**クリーンアップ */}
        <p>ウィンドウの幅: {windowWidth}px</p>
    </div>
    )
}
export default WindowResize;