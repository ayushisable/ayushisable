import React from 'react';

function TaskListNumbers({data}) {
    return ( 
        <>
        <div className='flex mt-10 gap-10 justify-between screen'>
             <div className='rounded-xl w-[45%] py-6 px-9 bg-red-400 '>
             <h2 className='text-3xl font-semibold'>{data.taskCounts.newTask}</h2>
             <h3 className='text-xl font-medium'>New Task</h3>
             </div>
        
        
             <div className='rounded-xl w-[45%] py-5 px-10 bg-blue-400 '>
             <h2 className='text-3xl font-semibold'>{data.taskCounts.completed}</h2>
             <h3 className='text-xl font-medium'>New Task</h3>
             </div>
              
             <div className='rounded-xl w-[45%] py-5 px-10 bg-green-400 '>
             <h2 className='text-3xl font-semibold'>{data.taskCounts.active}</h2>
             <h3 className='text-xl font-medium'>New Task</h3>
             </div>
           
             <div className='rounded-xl w-[45%] py-5 px-10 bg-yellow-400 '>
             <h2 className='text-3xl font-semibold'>{data.taskCounts.failed}</h2>
             <h3 className='text-xl font-medium'>New Task</h3>
             </div>
             </div> 
        </>
     );
}

export default TaskListNumbers;