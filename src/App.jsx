import React, { useContext, useEffect, useState } from "react";
import Login from "./Components/Auth/Login";
import EmployeeDashBoard from "./Components/Dashboard/EmployeeDashBoard";
import AdminDashboard from "./Components/Dashboard/AdminDashboard";
import { getLocalStroage, setLocalStroage } from "./Utils/LocalStorage";
import {AuthContext} from "./Context/AuthContexts";


const App= ()=>{
      
     const AuthData = useContext(AuthContext);
     console.log("AuthData :", AuthData);

    const [user,setUser] = useState(null);
    const [loggedInUserData , setLoggedInUserData] = useState(null);

    useEffect(()=>{
       setLocalStroage();
    },[])

    useEffect(()=>{
       if(AuthData){
         const loggedInUser = JSON.parse(localStorage.getItem('logedInUser'));
         if(loggedInUser){
            setUser(loggedInUser.role);
            setLoggedInUserData(loggedInUser);
            console.log("loggedInUser",loggedInUser); 
         }
       }
    },[AuthData])

    let employee_data;
    const loginHandler = (email,password)=>{
         if(AuthData && AuthData.admin.find((e)=> e.email == email && e.password == password) ){
            employee_data = AuthData.admin.find((e)=> e.email == email && e.password == password);
            setLoggedInUserData(employee_data);
            setUser('admin')
            localStorage.setItem('logedInUser',JSON.stringify({role:'admin',employee_data}));  

         }else if(AuthData) {
              employee_data = AuthData.employees.find((e)=> e.email == email && e.password == password);
             if(employee_data){
                setLoggedInUserData(employee_data);
                setUser('employee');
                localStorage.setItem('logedInUser',JSON.stringify({role:'employee',employee_data}));  
             }
         }else{
            alert("invalid Credential");
         }
    }
   return (
    <>
           {!user && <Login loginHandler={loginHandler} />}

            {user === "admin" && <AdminDashboard employee_data={loggedInUserData} />}

            {user === "employee" && <EmployeeDashBoard employee_data={loggedInUserData} />}
    </>
   )
}

export default App;