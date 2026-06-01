import React from 'react';
import './EmployeeDashBoard.css'
import Header from '../Header/Header';
import TaskStatus from '../TaskStatus/TaskStatus';

const EmployeeDashBoard = ({employee_data})=>{
  
     return (
        <>
            <div className="Author">
                  <Header employee_data={employee_data}/>
                  <TaskStatus employee_data={employee_data}/>
                  <div className="task-details">
                      {
                        employee_data.employee_data.tasks.map((item)=>{
                           return (
                              <div>
                              <div className="task-priority">
                                      <p>{item.category}</p>
                                      <h3>{item.taskDate}</h3>
                              </div>
                              <div className="task-title">
                                  <h3>{item.title}</h3>
                                  <p>{item.description}</p>
                              </div>
                            </div>
                           )
                        })
                      }
                  </div>
            </div>
        </>
     )
}
export default EmployeeDashBoard ;