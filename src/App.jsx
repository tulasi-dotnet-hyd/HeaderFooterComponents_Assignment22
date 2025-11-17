import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './components/HeaderComponent.jsx'
import HeaderComponent from './components/HeaderComponent.jsx'
import FooterComponent from './components/FooterComponent.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeaderComponent/>
      <h1 style={{color:"black",backgroundColor:"white",textAlign:"center"}}>Welcome to Components Demo</h1>
      <FooterComponent/>
    </>
  )
}

export default App
