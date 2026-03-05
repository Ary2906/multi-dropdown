import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MultipleTags from './components/MultipleTags'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MultipleTags />
    </>
  )
}

export default App
