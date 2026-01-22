'use client'
import { useRouter } from "next/navigation";
import { useReducer } from "react";

const data={
    name:'',
    email:'',
    number:null,
    password:''
}

const reducer=(state,action)=>{
    return {...state,[action.type]:action.value}
}

function Register(){
    const[state,dispatch]=useReducer(reducer,data)
    const router=useRouter()
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const res=await fetch('/api/auth/register',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            credentials:'include',
            body:JSON.stringify(state)
        })
        if(res.ok){
            alert('User Registered.........');
            router.push('/');
        }
        else{
            alert('error in registration...')
        }
    }
    return(
        <>
            <div>
                <h1>Register Page</h1>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter Name"/>
                    <br/>
                    <input type="email" name="email" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter Email"/>
                    <br/>
                    <input type="number" name="number" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter Number"/>
                    <br/>
                    <input type="password" name="password" onChange={(e)=>dispatch({value:e.target.value,type:e.target.name})} placeholder="Enter Password"/>
                    <br/>
                    <input type="submit"/>
                </form>
            </div>
        </>
    )
}
export default Register;