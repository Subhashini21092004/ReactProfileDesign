import React from 'react'
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  const home=()=>{
    navigate("/signup");
    
  }
   const login=()=>{
    navigate("/login");
  }


  return (
   <>
      <div className='main'>
        <div className='mobile-screen'>
          <h1>Welcome to PopX</h1>
          <p><b>Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</b></p>
          <button className='create-btn' onClick={home}>Create Account</button>
           <button className='login-btn' onClick={login}>Already Registered? Login</button>
        </div>
      </div>
    </>
  )
}

export default Landing