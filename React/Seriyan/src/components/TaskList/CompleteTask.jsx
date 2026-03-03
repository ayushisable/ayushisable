import React from 'react';
function CompletedTask ({data}) {
    return ( 
        <div className=' flex-shrink-0 h-full w-[300px] bg-blue-400 rounded-xl p-5'>
               <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 pt-1 rounded '>{data.category}</h3>
                <h4 className='text-sm'> {data.taskDate}</h4>
               </div>
                <h2 className='mt-5 text-xl font-semibold'>{data.taskTitle}</h2>
                
            <p className='text-sm'>{data.Description}</p>
              <div className='mt-2'>
                <button className='w-full'>Completed</button>
              </div>
            </div>
     );
}

export default CompletedTask ;