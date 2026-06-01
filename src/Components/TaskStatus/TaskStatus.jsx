const TaskStatus = ({employee_data})=>{
     const tasks_list = employee_data.employee_data.tasks;
     let newTask =  0;
     let completed = 0;
     let active = 0;
     let Failed =0;
     tasks_list.map((item)=>{
         if(item.newTask) newTask++;
         
         if(item.failed) Failed++;
         
         if(item.complete)   completed++;
         
         if(item.active) active++;
         
     })
     

     return (
        <>
            <div className="task-status">
                      <div className="task-card">
                             <div className="content">
                                <h1>{newTask}</h1>
                                <p>New Task</p>
                             </div>
                      </div>
                      <div className="task-card">
                            <div className="content">
                                <h1>{completed}</h1>
                                <p>Completed</p>
                             </div>
                      </div>
                      <div className="task-card">
                            <div className="content">
                                <h1>{active}</h1>
                                <p>Active</p>
                             </div>
                      </div>
                      <div className="task-card">
                            <div className="content">
                                <h1>{Failed}</h1>
                                <p>Failed</p>
                             </div>
                      </div>
                  </div>
        </>
     )
}

export default TaskStatus;