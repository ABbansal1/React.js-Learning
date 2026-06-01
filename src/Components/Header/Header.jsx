import React from 'react';

const Header = ({employee_data})=>{
      const HandleLogOut = ()=>{
            localStorage.removeItem('logedInUser');
            window.location.reload(); 
      }
      
     return (
        <>
        <div className="header-part">
                 <h1 className='Author-name'>Hello {employee_data.employee_data.fullname} </h1>
                 <button onClick={HandleLogOut} className='log-out'>Log Out</button>
        </div>
        </>
     )
}

export default Header;