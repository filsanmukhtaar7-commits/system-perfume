import mongoose from 'mongoose';
export const connectDB=()=>mongoose.connect(process.env.MONGO_URI).then(()=>console.log('MongoDB connected')).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1)});
