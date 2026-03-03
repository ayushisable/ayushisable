import React from 'react';
import Header from '../other/Header';
import CreateTask from '../other/CreateTask';
import AllTask from '../other/AllTask';
import TaskList from '../TaskList/TaskList';
import TaskListNumbers from '../other/TaskListNumbers';
function EmployeeDashboard(props) {
    
    return (
        <div>
            <Header  changeUser={props.changeUser} data={props.data}/>
            <TaskListNumbers data={props.data}/>
           <TaskList data={props.data} />
        </div>
      );
}

export default EmployeeDashboard;