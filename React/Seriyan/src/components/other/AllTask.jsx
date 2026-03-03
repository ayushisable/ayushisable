import React ,{useContext}from 'react';
import { AuthContext } from '../../context/AuthProvider';
function AllTask() {
 const [userData,setUserData] = useContext(AuthContext)

    return ( 
        <div className='bg-[#1c1c1c] p-5 rounded mt-5   '>
           
           <div className='bg-red-400 mb-2  py-2 px-4 flex justify-between rounded '>
             <h2 className='w-1/5 bg-red-600'>Employee Name</h2>
             <h3 className='w-1/5 bg-red-600'> New Task</h3>
             <h5 className='w-1/5 bg-red-600'>Active Task</h5>
             <h5 className='w-1/5 bg-red-600'>Completed</h5>
             <h5 className='w-1/5 bg-red-600'>Failed</h5>
            </div>
           
            <div className=''>
             {userData.map(function(elem,idx){
             return  <div  key={idx} className=' border-2 border-emerald-500  mb-2  py-2 px-4 flex justify-between rounded '>
             <h2 className='w-1/5  text-lg font-medium '>{elem.firstname}</h2>
             <h3 className='w-1/5 text-lg font-medium  text-blue-600'>{elem.taskCounts.newTask}</h3>
             <h5 className='w-1/5 text-lg font-medium  text-yellow-600'>{elem.taskCounts.active}</h5>
             <h5 className='w-1/5  text-lg font-medium  text-green-600'>{elem.taskCounts.completed}</h5>
             <h5 className='w-1/5 text-lg font-medium  text-red-600'>{elem.taskCounts.failed}</h5>
            </div>
             
          })}
          </div>
          {/* <div className='bg-green-400 mb-2  py-2 px-4 flex justify-between rounded '>
           <h2>Sarthak</h2>
           <h3>Make a UI</h3>
           <h5>Status</h5>
          </div>
          <div className='bg-blue-400  mb-2 py-2 px-4 flex justify-between rounded '>
           <h2>Sarthak</h2>
           <h3>Make a UI</h3>
           <h5>Status</h5>
          </div> */}

        </div>
     );
}

export default AllTask;