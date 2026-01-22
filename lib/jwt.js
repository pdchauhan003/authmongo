import jwt from 'jsonwebtoken';

const Secret='payloadDataABC'
export const generateToken=(payload)=>{
    return jwt.sign(payload,Secret);
}

export const verifyToken=(token)=>{
    console.log('varify token')
    console.log(jwt.decode(token))
    console.log(jwt.verify(token,Secret))
    return jwt.verify(token,Secret);
}