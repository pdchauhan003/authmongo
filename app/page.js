'use client'
import { useRouter } from "next/navigation";
import { useReducer } from "react";
import Link from "next/link";

const data={
  email:'',
  password:''
}

const reducer=(state,action)=>{
  return {...state,[action.type]:action.value}
}

function Login(){
  const router=useRouter();
  const[state,dispatch]=useReducer(reducer,data)
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const res=await fetch('/api/auth/login',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      credentials:'include',
      body:JSON.stringify(state)
    })
    console.log(res)
    let data=await res.json();
    console.log(data)
    if(res.ok){
      
      // alert('Login success.........');
      console.log("............................")
      router.push('/dashboard')
    }
    else{
      alert('error in login...')  
    }
  }
  return(
    <>
      <div>
        <h1>Login Page</h1>
        <form onSubmit={handleSubmit}>
          <input type="email" name="email" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter Email"/>
          <br/>
          <input type="password" name="password" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter password"/>
          <br/>
          <input type="submit"/>
        </form>
        <p>- if not registered then click <Link href='/register'>Register</Link></p>
      </div>
    </>
  )
}
export default Login;