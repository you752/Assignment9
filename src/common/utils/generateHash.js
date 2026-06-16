import bcrypt from "bcrypt";
import { getEnv } from '../../../config/env.service.js';


export const generateHash = async (password) => {
    if (!password) {
        throw new Error("Password is required for hashing");
    }

    return await bcrypt.hash(password,Number(getEnv('SALT')));
};

export const compareHash = async(password,Userpassword)=>{
const com = await bcrypt.compare(password, Userpassword);
return com
}
