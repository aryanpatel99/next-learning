import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
    if (isConnected) {
        return;
    }
    try {
        const db = await mongoose.connect(process.env.MONGODB_URL!);
        isConnected = db.connections[0].readyState === 1;
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Error while connecting to database", error);
        throw new Error("Failed to connect to database");
    }
}
