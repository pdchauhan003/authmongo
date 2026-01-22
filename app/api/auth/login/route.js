import { NextResponse } from "next/server";
import {modelUser} from '@/lib/db.js'
import { generateToken } from "@/lib/jwt.js";

export async function POST(req){
    const {email,password}=await req.json();
    const findUser=await modelUser.findOne({email});
    if(findUser){
        console.log('user is registered....')
        if(findUser.password==password){
            const token=generateToken({email:email});
            const response=NextResponse.json({message:'Login Successfull',success:true},{status:200});
            response.cookies.set('token',token,{path:'/',httpOnly:true,sameSite:'lax'});
            return response;
        }
        else{
            return NextResponse.json({message:'incorrect password'},{status:401});
        }
    }
    else{
        return NextResponse.json({message:'User not registered Plz Register...'},{status:401});
    }
}