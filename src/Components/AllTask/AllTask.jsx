import React, { act, useContext } from 'react';
import './AllTask.css'
import { AuthContext } from '../../Context/AuthContexts';

const AllTask = ()=>{
     const data = useContext(AuthContext);
     const employees = data.employees;

  

    
     return (
        <>
          <div className="task-header">
                <h3>Name</h3>
                <h3>Email</h3>
                <h3>New Task</h3>
                <h3>Completed</h3>
                <h3>Failed</h3>
                <h3>Active</h3>
               

          </div>
          <div className="all-task">
             {
                employees.map((item)=>{
                    return (
                      <div className='all-task-details'>
                      <p>{item.fullname}</p>
                      <p>{item.email}</p>
                      <p>{item.taskCount.newTask}</p>
                      <p>{item.taskCount.complete}</p>
                      <p>{item.taskCount.failed}</p>
                      <p>{item.taskCount.active}</p>
                    

                     </div>
  
                    )
                })
             }
          </div>
        </>
     )
}

export default AllTask;