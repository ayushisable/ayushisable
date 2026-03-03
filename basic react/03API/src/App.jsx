import { useState } from 'react';
import axios from 'axios';


function App() {
  const [data, setdata] = useState([])

  const getData =async ()=> {
      const response = await axios.get('https://picsum.photos/v2/list')
        setdata ( response.data)
      console.log(data)

    }

  return (
    <>
      <button onClick={getData} className='bg-blue-700 px-8 py-3 rounded m-5 active:scale-95' > Get date</button>
      <div  className='bg-gray-950 p-5 mt-5'>
        {data.map(function(ele,idx){
        return <div key={idx} className='bg-white  shadow-slate-50 m-4' >
        <img  className =' h-40 rounded px-10 flex items-center'src={ele.download_url} alt="" />
        <h1 className='text-end '>{ele.author}</h1>
        </div>

   })}
        
      </div>
    </>
  )
}

export default App
