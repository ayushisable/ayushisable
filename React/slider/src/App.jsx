

import { useState ,useEffect} from 'react'

import './App.css'
import Apppawan from './pawan';
import Input from './Input';
import ScrollComponent from './Scrol';
import Header from './Header';
import Contact from "./page/Contact";
import Home from "./page/Home";
import About from "./page/Abot";
import React from 'react';
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Param from './page/Param';
import Course from './page/course';
import Offer from './page/Offer';
const router = createBrowserRouter([
    {path:"/",
     element: <div>
         <Header/>
         <Home/> 
     </div> 
    },
    {path:"/about",
        element:  <div>
        <Header/>
        <About/>  
    </div>,
    children:[
      {
        path:"course",
        element:<div>
          <Header/>
          <Course/>
        </div>
      },
      {
        path:"offer",
        element:<div>
          <Offer/>
        </div>
      }
    ]
    
     },
    {path:"/contact",
      element: <div>
      <Contact/>  
  </div> 
    },  
    {
      path:"/student/:id",
      element:<div>
        <Header/>
        <Param/>
      </div>
      
    } 
])

function App() {
  

  return (
    <>
   
   {/* <ScrollComponent/> */}
    {/* {<Input/>} */}
   
    {/* <Header/> */}
      <RouterProvider router={router}/>
    </>
  )
}

export default App
