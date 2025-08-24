import React, { useState } from 'react'
import './App.css'

function AuthForm() {
    const[islogin, setisLogin] = useState(true);
  return (
    <div className='container'>
    <div className="form-container">
        <div className="form-toggle">
            <button className={islogin ? 'active' : ""} onClick={() => setisLogin(true)}>Login</button>
            <button className={!islogin ? 'active' : ""} onClick={() => setisLogin(false)}>SIgnUp</button>
        </div>
        {islogin ? <>
        <div className='form'><h2>Login form</h2>
        <input type="text" placeholder='Email' />
        <input type="password" placeholder='password' />
        <a href="#">Forgot Password</a>
        <button>Login</button>
        <p>Not a Member <a href="#" onClick={() => setisLogin(false)}>Signup Now</a></p>
        </div>
       
        </>
        : 
         <>
        <div className='form'><h2>Signup form</h2>
        <input type="text" placeholder='Email' />
        <input type="password" placeholder='password' />
          <input type="password" placeholder='password' />
      
        <button>Signup</button>
   
        </div>
       
        </> }
    </div>
    </div>
  )
}

export default AuthForm