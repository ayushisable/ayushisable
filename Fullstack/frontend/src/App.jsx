import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';



function App() {
  const [jokes, setjokes] = useState([])
  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setjokes(response.data)
    })
    .catch((error) =>{
      console.log(error)
      
    })
  },[])
 
  return (
    <>
     {/* <h1>Jokes</h1>
     {
      jokes.map((joke,index) =>(
         <div>
      <h4>Jokes :{joke.length}</h4>
     <p>Actor : {joke.actor}</p>
     <p>{joke.joke}</p>
         </div>
      )) 
     } */}


     <Router>
      <nav>
        <div className='bg-green-500 p-5' >
        <Link to="/">Home</Link> | 
        <Link to="/about">About</Link> | 
        <Link to="/contact">Contact</Link> 
        </div>
        
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>

    </>
  )
}

export default App
