import mongoose from 'mongoose';
import config from '../config/config.js'

const connectDB=async()=>{
    try {
        const conn=await mongoose.connect(config.MONGO_URI);

        console.log('MONGODB CONNECTED')
    } catch (error) {
        console.log(error.message)
    }
}

export default connectDB;