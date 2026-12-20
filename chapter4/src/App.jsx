import { useState } from 'react'
import { Header } from './components/page/Header'
import { Footer } from './components/page/Footer'
import { Content } from './components/page/Content'

function App() {
  // テーマは親で管理して、HeaderとFooterに渡す
  const [theme, setTheme] = useState('light')

  return (
    <>
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <Content theme={theme}>メインコンテンツが入ります</Content>
      <Footer theme={theme} />
    </div>
    </>
  )
}

export default App
