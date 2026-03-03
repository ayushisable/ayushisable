import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Route,Routes } from 'react-router-dom'
import About from './assets/Page/About'
import Header from './assets/component/Header'
import Product from './assets/Page/Product'
import Home from './assets/Page/home'
import Contact from './assets/Page/Contact'

function App() {
  
  return (
    <>
    <Header/>
     <Routes>
      <Route path='/about' element={<About/>}/>
      <Route path='/Product' element={<Product/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/Home' element={<Home/>}/>
     </Routes>
    </>
  )
}

export default App
