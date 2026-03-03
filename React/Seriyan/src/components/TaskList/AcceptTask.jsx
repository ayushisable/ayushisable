import React from 'react';
function AcceptTask({data}) {
    // console.log(data.taskDescription)
    return ( 
        <div className=' flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl p-5'>
               <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 pt-1 rounded '>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
               </div>
                <h2 className='mt-5 text-xl font-semibold'>{data.taskTitle}</h2>
                <p className='text-sm'>
                    {data.taskDescription}</p>
                <div className='flex justify-between mt-4'>
                    <button className='bg-green-500  rounded py-1 px-2 text-sm'>Mark as Completed</button>
                    <button className='bg-red-500 rounded py-1 px-2 text-sm'>Mark as Faild</button>
                </div>
            </div>
     );
}

export default AcceptTask;