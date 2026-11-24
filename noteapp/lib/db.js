import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/NoteApp");
    console.log("🟩 Database has been connected...");
  } catch (error) {
    throw new Error(error);
  }
}
