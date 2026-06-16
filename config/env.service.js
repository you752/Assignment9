import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path:path.resolve('../config/.env')})

export const getEnv = (key) => {
    return process.env[key];
};
