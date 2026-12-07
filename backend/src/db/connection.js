import mongoose from "mongoose"
import {DB_NAME} from "../constant.js"
import "dotenv/config"
const DB_Connection = async () => 
{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        
        console.log(`mongoDB connected \nHost : ${connectionInstance.connection.host}`) 
}

export {DB_Connection}