import React, { useState } from 'react'
import './Login.css';
import {login,signup} from "../../firebase"




const Login = () => {
  const [signState,SetsignState] = useState('Sign In')
  const [name,setName]=useState('')
  const [email,setEmail]=useState('gaurav@demo.in')
  const [password,setPassword]=useState('Sac@1198')
  const [ loading,setloading]=useState(false)
  const user_auth = async (event)=>{
    event.preventDefault()
    setloading(true);
    if(signState==="Sign In"){
      await login(email,password)

    }else{
      await signup(name,email,password);
    }
    setloading(false)
  }
  return (
    loading?<div className="login-spinner">
      <img src="/netflix_spinner.gif" alt="" />
    </div>:
    <div className='login'>
      <img src="/logo.png" className='login-logo' alt="" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form >
          {signState==='Sign Up'?<input  value={name} onChange={(e)=>{setName(e.target.value)}}type = "text" placeholder='Your name'/>:<></>}
          
          <input value={email} onChange={(e)=>{setEmail(e.target.value)}}  type = "email" placeholder=' Email only'/>
          <input  value={password} onChange={(e)=>{setPassword(e.target.value)}}type = "password" placeholder=' Password'/>
          <button onClick={user_auth} type='submit'>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox"/>
              <label htmlFor=''>Remember Me</label>
              
            </div>
             <p>Need help?</p>
          </div>
          
        </form>
        <div className="form-switch">
         {signState === 'Sign In' ?
      <p>New to ANIMESHOW? <span onClick={() => {SetsignState("Sign Up")}}>Sign Up Now</span></p>
      :
      <p>Already have an account? <span onClick={() => {SetsignState("Sign In")}}>Sign In Now</span></p>
    }
          
          
        </div>
      </div>
    </div>

  )
}

export default Login