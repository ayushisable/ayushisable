import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [check,setcheck] =useState(false)
  const [selectedList ,setselectedList] = useState('')
  const [data, setData] = useState('')
  const fetchJoke = (selectedList) =>{
     
    fetch(`https://official-joke-api.appspot.com/jokes/${selectedList}/1`)
      .then(respose =>respose.json())
      .then(data =>setData(data[0]))
      console.log(data)
      console.log(data.type)
     
  }
  console.log(selectedList)

  const handelChange = (event) =>{
    setselectedList(event.target.value)
  }

 useEffect(  ()=>{
      fetchJoke ('random');
      setcheck(true)
 },[])
       


  return (
    <>
     <h1>Jokes</h1>
     <div>
            <h1>Select an Option</h1>
            <select value={selectedList} onChange={handelChange}>
                <option value="">--Please choose an option--</option>
                <option value="general">general</option>
                <option value="programming">programming</option>
                <option value="dad">dad</option>
                <option value="knock-knock">knock-knock</option>

            </select>
           
        </div>
     <button 
     
     className='bg-green-400 px-4 py-1 border-1 rounded-md hover:bg-blue-300'
     onClick={fetchJoke}
     >Click here for more jokes</button>
     <div>
     
     <div>{data.setup}</div>
     <div>punchline : {data.punchline} 😂 </div>
            
        </div>
    </>
  )
}

export default App
