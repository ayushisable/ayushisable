import React from 'react';

import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Apppawan() {
  const data =['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_THJNnDxUdx7eIV07QahCviDdchz72qjiDQ&s',
    'https://i.pinimg.com/736x/79/a4/31/79a431d6be56c50f381401dfa342ea83.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLgR7E33vHcuY6-JUGMvAI2G3_TV0SbsFvIHYNez1sv9XVbl8t',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxHLkHGg5qjMhHkgc0ZjJv8PDAiqLtHScxvg&s',
    'https://i.pinimg.com/originals/ff/46/8b/ff468b26508a9df007d2494950cc6f04.jpg'
  ]
  const [count, setCount] = useState(0)

  useEffect (() =>{
    setTimeout(() => {
      handleLeft()
    }, 5000);
  },[count])

  const handleLeft = function () {
    if(count == data.length-1) {
      setCount((prev) => prev = 0 );
    }
    else{
      setCount((prev) => prev + 1);
    }
  }
  const handleRight = function () {
      if(count == 0) {
        setCount((prev) => prev = data.length-1);
      }
      else{
        setCount((prev) => prev - 1);
      }
    
   
  }
 

  return (
    <>
    
      <div className='flex justify-center'>
      <button className='bg-green-400 px-1 rounded m-2 h-10 active:scale-110
       'onClick ={handleRight}>
          Right
        </button>
        <div className=''>
          <img src={data[count]} alt="" 
          className='rounded
           w-60' />
           {/* {data.map((url,index) =>{
            <img key={index}
             src={url} alt="" className='rounded w-60'  />
           })} */}
        </div>
        <button className='bg-green-400 px-1 rounded m-2 h-10  active:scale-110'
         onClick ={handleLeft}>
       
          left
        </button>
        
      </div>
      
    </>
  )
}

export default Apppawan
