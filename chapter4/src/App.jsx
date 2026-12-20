import { useState } from 'react'
import { Header } from './components/page/Header'
import { Footer } from './components/page/Footer'

function App() {
  // テーマは親で管理して、HeaderとFooterに渡す
  const [theme, setTheme] = useState('light')

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <Footer theme={theme} />
    </>
  )
}

export default App
