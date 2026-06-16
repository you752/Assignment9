import jwt from "jsonwebtoken"
import { getEnv } from "../../../config/env.service.js"

export const generateToken = (data)=>{
    return jwt.sign(
        data,
        getEnv("JWT_SECRET"),
        { expiresIn: "1h" }
    );
}

export const decodedToken = (data)=>{
    let dec =jwt.verify(data,getEnv('JWT_SECRET'))
    return dec
}