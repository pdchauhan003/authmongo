
import { NextResponse } from "next/server";
import {modelUser} from '@/lib/db.js'

export async function POST(req){
    const {name,email,number,password}=await req.json();
    if(!email || !password || !number || !name ){
            return NextResponse.json({message:'plz fillup all fields...'},{status:401});
    }
    const findEmail=await modelUser.findOne({email});
    const findNumber=await modelUser.findOne({number});
    if(findEmail){
        return NextResponse.json({message:'Email is already exists...'},{status:401});
    }
    if(findNumber){
        return NextResponse.json({message:'Number is already exists...'},{status:401});
    }
    const user=new modelUser({name,email,number,password});
    await user.save();
    return NextResponse.json({message:'User registered success'},{status:200})
}