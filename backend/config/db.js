
import mongoose from "mongoose";

export const connectDB = async () => {
  console.log(" MONGO_URI:", process.env.MONGO_URI);

  if (!process.env.MONGO_URI) {
    console.error(" MONGO_URI is undefined. Check your .env file.");
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(` MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(" DB connection error:", error.message);
    process.exit(1);
  }
};
