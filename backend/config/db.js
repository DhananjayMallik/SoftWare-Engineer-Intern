// Here we connect the database logic
import mongoose from "mongoose";
const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to dataBase");
    } catch (error) {
        console.log("DataBase faied to connect", error);
    }
}
export default dbConnection;