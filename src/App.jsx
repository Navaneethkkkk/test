import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Main from './Components/Main'
import LayoutRoutes from './Routes/LayoutRoutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <LayoutRoutes/>
    </>
  )
}

export default App
