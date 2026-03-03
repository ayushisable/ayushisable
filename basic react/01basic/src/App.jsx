import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './component/Header';
import User from'./component/User';


function App() {
  let [counter, setCounter] = useState(15);
  let [Name, setName] = useState('');
  const submitHandler = (e) =>{
    e.preventDefault()
    console.log(username);
    setUsername('')
  }
  let [username,setUsername] = useState('');

  return (
    <>
      <Header/>
      <button className=' bg-blue-500 m-3 p-1' onClick={() =>{
   
   //counter = counter+10
   setCounter(counter+10)
 }}>increse</button>
      <button className=' bg-blue-500 m-3 p-1' onClick={()=>{
        setCounter(counter-10)
      }}>decrese</button>
      <h1> user number {counter} </h1>


     <h1 className='text-xl'>hii kese ho {Name}</h1>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} >
          {/* two way binding  */}
          <input
          value={username}
          onChange={(e)=>{
            setUsername(e.target.value)
          }}
          className='m-2 rounded' type="text" placeholder='Enter your name' />
          <button className='bg-blue-800 m-5 p-1 rounded-xl'
           onClick={()=>{ 
           Name ='iuc'
           setName(Name)
           }}> Submit </button>


           <div> 
            <User a ="hitesh"/>
            <User a ="nitesh"/>
            <User a ="brijesh"/>
           </div>
        </form>
    
       
    </>
  )
}

export default App
