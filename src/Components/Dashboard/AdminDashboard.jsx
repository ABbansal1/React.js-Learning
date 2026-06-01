import React from 'react'
import Header from "../Header/Header"
import TaskList from '../TaskList/TaskList';
import AllTask from '../AllTask/AllTask';

const AdminDashboard = ({employee_data})=>{
     return (
        <>
          <Header employee_data={employee_data}/>
          <TaskList employee_data={employee_data}/>
          <AllTask employee_data={employee_data}/>

        </>
     )
}

export default AdminDashboard;