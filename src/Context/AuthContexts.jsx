import React, { use, useEffect } from 'react';
import { createContext, useState } from "react";
import { getLocalStroage } from '../Utils/LocalStorage';

export const AuthContext = createContext();

const AuthContexts = ({children})=>{
    const [userData, setUserData] = useState(null);

    useEffect(()=>{
        const {employees,admin}  = getLocalStroage();
        setUserData({employees,admin});
    },[])

     return (
        <>
           <AuthContext.Provider value={userData}>
            {children}
           </AuthContext.Provider>
        </>
     )
}

export default AuthContexts;