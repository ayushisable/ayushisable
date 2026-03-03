import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './component/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='bg-green-400 text-blue p-4 br 20' >css test</h1>
        <Card username ="Chai aur code" color ="black" />
        <Card username ="Hello iuc" color ="green"/>
        <Card/>
      
    </>
  )
}

export default App
