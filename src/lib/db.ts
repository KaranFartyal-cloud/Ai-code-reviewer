import mongoose, { mongo } from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

const dbConnect = async (): Promise<void> => {
  if (connection.isConnected) {
    console.log("already connected to database");
    return;
  }
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO URI is undefined");
    }
    const db = await mongoose.connect(process.env.MONGO_URI);
    console.log(db);
  } catch (error) {
    console.log("error occured", error);
    process.exit(1);
  }
};

export default dbConnect;
