import mongoose from "mongoose";

const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI_DIRECT || process.env.MONGODB_URI

    if (!mongoUri) {
        throw new Error("Set MONGODB_URI or MONGODB_URI_DIRECT in backend/.env")
    }

    mongoose.connection.on('connected', () => console.log("Database Connected"))
    await mongoose.connect(mongoUri)

}

export default connectDB;

// Do not use '@' symbol in your databse user's password else it will show an error.
