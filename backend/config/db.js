import mongoose from "mongoose";
import jsonlogger from 'session-logger';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ MongoDB Connected');
    jsonlogger();
  } catch (error) {
    console.error(' MongoDB connection failed:', error.message);
    process.exit(1); 
  }
};
