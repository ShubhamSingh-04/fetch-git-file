import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FetchGitFile from './components/FetchGitFile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FetchGitFile />
    </>
  )
}

export default App
