import React, { useState } from 'react';
import './TaskList.css'
import { getLocalStroage } from '../../Utils/LocalStorage';
const TaskList = ()=>{
        const [title , setTitle] = useState();
        const [description , setDescription] = useState();
        const [date , setDate] = useState();
        const [assign , setAssign] = useState();
        const [category , setCategory] = useState();


        const handleSubmit = (e)=>{
                e.preventDefault();

                const newTask = {
                    title : title,
                    description: description,
                    category: category,
                    taskDate : date,
                    newTask: true,
                    failed : false,
                    complete : false,
                    active: true
                }

                const data = getLocalStroage();
                const employee = data.employees.find(
                        (item) => item.fullname === assign
                    );
                
                    if (employee) {
                        employee.tasks.push(newTask);
                
                        employee.taskCount.newTask += 1;
                        employee.taskCount.active += 1;
                
                        localStorage.setItem("employees", JSON.stringify(data.employees));
                    }
                
                    console.log(data);
        }
  
     return (
          
        <>
          <form onSubmit={(e)=> handleSubmit(e)} >
             <div className="task-list">
                
                 <div className="task-details" >
                            <label htmlFor="">Task Title</label>
                            <input onChange={(e)=>setTitle(e.target.value)} type="text" placeholder='Enter Title..'/>
                            <label htmlFor="">Date</label>
                            <input onChange={(e)=>setDate(e.target.value)} type="Date" placeholder='Enter Title..'/>
                            <label htmlFor="">Assign to</label>
                            <input onChange={(e)=>setAssign(e.target.value)} type="text" placeholder='Enter Title..'/>
                            <label htmlFor="">Category</label>
                            <input onChange={(e)=>setCategory(e.target.value)} type="text" placeholder='Enter Title..'/>
                </div>

                <div className="task-description">
                            <label htmlFor="">Description</label>
                            <textarea onChange={(e)=>setDescription(e.target.value)} name="" id="" rows={10} cols={40}></textarea>
                            <button>Create Task</button>
                
                </div>
                 
               
             </div>
          </form>
     
        </>
     )
}

export default TaskList;