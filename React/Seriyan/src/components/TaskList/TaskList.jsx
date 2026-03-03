import React from 'react';
import CompletedTask  from './CompleteTask';
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import FailedTask from './FailedTask';
function TaskList({data}) {
    return ( 
        <div  id='tasklist' className='h-[300px] overflow-auto flex item-center justify-start gap-5 flex-nowrap w-full py-5 mt-10'>
          {data.tasks.map((elem,idx) =>{
           if(elem.active){
            return <AcceptTask key ={idx} data= {elem}/>
           }
           if(elem.newTask){
            return <NewTask key ={idx} data= {elem}/>
           }
           if(elem.completed){
            return <CompletedTask key ={idx} data= {elem}/>
           }
           if(elem.failed){
            return <FailedTask key ={idx} data= {elem}/>
           }
          })}
            
        </div>
     );
}

export default TaskList;