import React, { useState } from 'react';
import './Login.css'

const Login = ({loginHandler})=>{
     const [email,setEmail] = useState();
     const [password,setPassword] = useState();

     const LoginHandler = (e)=>{
         e.preventDefault();
         loginHandler(email,password);

     }

     return (
        <>
           <div className="container">
               <div className="header">
                     <h3 className='heading'>Login</h3>
                    
                        <form onSubmit={(e)=>LoginHandler(e)} className="input-fields">
                            <input required value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='Enter Email...' />
                            <input required value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder='Enter Password...' />
                            <button className='sing-in' onSubmit={(e)=> LoginHandler(e)}>Sing In</button>
                        </form>
                  
               </div>
           </div>
        </>
     )
}

export default Login;