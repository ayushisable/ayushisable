import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useContext } from 'react'
import { DataContext } from './assets/context/context'
import Header from '../../04link/src/assets/component/Header'
import Helper from './assets/component/Header'
import Footer from './assets/component/Footer'


function App() {
  
const data = useContext(DataContext)
  return (
    <>
      <h1 className='bg-green-400'>hii</h1>
      <h1> this is APP {data.username}</h1>
      <Header/>
      <Helper/>
      <Footer/>
    </>
  )
}

export default App
